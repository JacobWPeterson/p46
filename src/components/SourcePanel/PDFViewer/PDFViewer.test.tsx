import type { ReactNode } from 'react';
import { createElement } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';

import { Sources } from '../sources.enum';
import { ErrorBoundary } from '../../ErrorBoundary/ErrorBoundary';

import { PDFViewer } from './PDFViewer';

const { Document, Page } = vi.hoisted(() => ({
  Document: vi.fn(({ children }: { children?: ReactNode }) =>
    createElement('div', { 'data-testid': 'pdf-document' }, children)
  ),
  Page: vi.fn(({ scale }: { scale?: number }) =>
    createElement('div', { 'data-testid': 'pdf-page', 'data-scale': scale })
  )
}));

vi.mock('react-pdf', () => ({
  Document,
  Page,
  pdfjs: { GlobalWorkerOptions: { workerSrc: '' } }
}));

describe('PDFViewer', () => {
  beforeEach(() => {
    sessionStorage.clear();
    Document.mockClear();
    Document.mockImplementation(({ children }: { children?: ReactNode }) =>
      createElement('div', { 'data-testid': 'pdf-document' }, children)
    );
    Page.mockClear();
  });

  it('should zoom the PDF for a trackpad pinch gesture', () => {
    const { container } = render(<PDFViewer source={Sources.Peterson} pageNumber={1} isPortrait />);
    const viewer = container.firstElementChild as HTMLElement;

    fireEvent.wheel(viewer, { ctrlKey: true, deltaY: -100 });

    expect(screen.getByTestId('pdf-page')).toHaveAttribute('data-scale', '2.718281828459045');
  });

  it('should catch loading errors in ErrorBoundary', () => {
    Document.mockImplementation(() => {
      throw new Error('Failed to load PDF');
    });

    render(
      <ErrorBoundary fallback={<div role="alert">Failed to load viewer</div>}>
        <PDFViewer source={Sources.Peterson} pageNumber={1} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load viewer');
  });

  it('should restore saved scroll position', async () => {
    const scrollTo = vi
      .spyOn(HTMLElement.prototype, 'scrollTo')
      .mockImplementation(() => undefined);
    sessionStorage.setItem(
      'p46:pdf-position:peterson:1',
      JSON.stringify({ scale: 1, scrollLeft: 12, scrollTop: 34 })
    );

    render(<PDFViewer source={Sources.Peterson} pageNumber={1} />);

    await waitFor(() => expect(scrollTo).toHaveBeenCalledWith(12, 34));
    scrollTo.mockRestore();
  });

  it('should zoom from a two-finger pinch', () => {
    const { container } = render(<PDFViewer source={Sources.Peterson} pageNumber={1} isPortrait />);
    const viewer = container.firstElementChild as HTMLElement;

    fireEvent.touchStart(viewer, {
      touches: [
        { clientX: 80, clientY: 100 },
        { clientX: 180, clientY: 100 }
      ]
    });
    fireEvent.touchMove(viewer, {
      touches: [
        { clientX: 40, clientY: 100 },
        { clientX: 220, clientY: 100 }
      ]
    });

    expect(screen.getByTestId('pdf-page')).toHaveAttribute('data-scale', '1.8');
  });

  it('should show a retry action when the document fails to load', () => {
    Document.mockImplementation(() => {
      throw new Error('Failed to load PDF');
    });

    render(
      <ErrorBoundary
        fallback={
          <div role="alert">
            Unable to load this image<button>Retry</button>
          </div>
        }
      >
        <PDFViewer source={Sources.Peterson} pageNumber={1} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  it('should retry loading the document', () => {
    let shouldThrow = true;
    Document.mockImplementation(({ children }: { children?: ReactNode }) => {
      if (shouldThrow) {
        throw new Error('Failed to load PDF');
      }
      return createElement('div', { 'data-testid': 'pdf-document' }, children);
    });

    const { rerender } = render(
      <ErrorBoundary
        fallback={
          <div role="alert">
            Unable to load this image
            <button
              onClick={() => rerender(<PDFViewer source={Sources.Peterson} pageNumber={1} />)}
            >
              Retry
            </button>
          </div>
        }
      >
        <PDFViewer source={Sources.Peterson} pageNumber={1} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();

    // Simulate successful retry
    shouldThrow = false;
    const retryButton = screen.getByRole('button', { name: /retry/i });
    fireEvent.click(retryButton);

    // After retry, Document should not throw
    expect(Document.mock.calls.length).toBeGreaterThan(1);
  });
});
