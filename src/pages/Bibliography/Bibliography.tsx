import { isValidElement, type ReactElement, type ReactNode } from 'react';

import styles from './Bibliography.module.scss';

const getTextContent = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join('');
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getTextContent(node.props.children);
  }

  return '';
};

const AmazonSearchLink = ({ children }: { children: ReactNode }): ReactElement => {
  const searchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    getTextContent(children).trim()
  )}&i=stripbooks&tag=jacobwpeterso-20`;

  return (
    <a href={searchUrl} target="_blank" rel="noreferrer" className={styles.Link}>
      {children}
    </a>
  );
};

export const Bibliography = (): ReactElement => (
  <div className="PageWrapper">
    <h1 className={styles.H1}>Bibliography</h1>
    <p className={styles.Disclosure}>
      These links to Amazon are affiliate links, and I earn a small commission if you purchase
      through them.
    </p>
    <div className={styles.Container}>
      <div className={styles.Section}>
        <p className={styles.Item}>
          Aland, Barbara. “Sind Schreiber früher neutestamentlicher Handschriften
          InterpretendesTextes?” 114–122 in{' '}
          <AmazonSearchLink>
            <i>Transmission and Reception: New Testament Text-Critical and Exegetical Studies</i>
          </AmazonSearchLink>
          , edited by Jeff W. Childers and D. C. Parker. T&S III 4. Piscataway, NJ: Gorgias, 2006.
        </p>
        <p className={styles.Item}>
          ––––– “The Significance of the Chester Beatty in Early Church History,” 108–121 in{' '}
          <AmazonSearchLink>
            <i>
              The Earliest Eospels: The Origins and Transmission of the Earliest Gospels; The
              Contribution of the Chester Beatty Gospel Codex P45,
            </i>
          </AmazonSearchLink>{' '}
          edited by Charles Horton. JSNTSup 258. London: T&T Clark, 2004.
        </p>
        <p className={styles.Item}>
          Aland, Kurt.{' '}
          <AmazonSearchLink>
            <i>Repertorium der griechischen christlichen Papyri.</i>
          </AmazonSearchLink>{' '}
          Vol. 1: Biblische Papyri. PTS 18. Berlin: De Gruyter, 1976.
        </p>
        <p className={styles.Item}>
          ––––– &quot;The Significance of the Papyri for Progress in New Testament Research,&quot;
          325–346 in{' '}
          <AmazonSearchLink>
            <i>
              The Bible in Modern Scholarship: Papers Read at the 100th Meeting of the Society of
              Biblical Literature, December 28–30, 1964,
            </i>
          </AmazonSearchLink>{' '}
          edited by J. Philip Hyatt. Nashville: Abingdon, 1965.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>Studien zur Überlieferung des Neuen Testaments und seines Textes.</i>
          </AmazonSearchLink>{' '}
          ANTF 2. Berlin: de Gruyter, 1967.
        </p>
        <p className={styles.Item}>
          ––––– &quot;Zur Liste der Neutestamentlichen Handschriften. VI.&quot; <i>ZNW.</i> 48
          (1957): 141–191.
        </p>
        <p className={styles.Item}>
          Aland, Kurt and Barbara Aland.{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament: An Introduction to the Critical Editions and to the
              Theory and Practice of Modern Textual Criticism.
            </i>
          </AmazonSearchLink>{' '}
          2nd rev. ed. Translated by Erroll F. Rhodes. Grand Rapids: Eerdmans, 1995.
        </p>
        <p className={styles.Item}>
          Aland, Kurt, Michael Welte, Beate Köster, and Klaus Junack.{' '}
          <AmazonSearchLink>
            <i>Kurzgefaßte Liste der griechischen Handschriften des Neuen Testaments.</i>
          </AmazonSearchLink>{' '}
          2nd ed. ANTF 1. Berlin: de Gruyter, 1994. (1st ed., 1963)
        </p>
        <p className={styles.Item}>
          Aland, Kurt, Annette Benduhn-Merz, Gerd Mink, and Horst Bachmann.{' '}
          <AmazonSearchLink>
            <i>
              Text und Textwert der griechischen Handschriften des Neuen Testaments II: Die
              Paulinischen Briefe, Band 1: Allgemeines, Römerbrief und Ergänzungsliste.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 16. Berlin: de Gruyter, 1991.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              Text und Textwert der griechischen Handschriften des Neuen Testaments II: Die
              Paulinischen Briefe, Band 2: Der 1. und der 2. Korintherbrief.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 17. Berlin: de Gruyter, 1991.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              Text und Textwert der griechischen Handschriften des Neuen Testaments II: Die
              Paulinischen Briefe, Band 3: Galaterbrief bis Philipperbrief.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 18. Berlin: de Gruyter, 1991.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              Text und Textwert der griechischen Handschriften des Neuen Testaments II: Die
              Paulinischen Briefe, Band 4: Kolosserbrief bis Hebräerbrief.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 19. Berlin: de Gruyter, 1991.
        </p>
        <p className={styles.Item}>
          Allen, Garrick V., ed.{' '}
          <AmazonSearchLink>
            <i>
              The Future of New Testament Textual Scholarship: From H. C. Hoskier to the Editio
              Critica Maior and Beyond
            </i>
          </AmazonSearchLink>{' '}
          WUNT 417. Tübingen: Mohr Siebeck, 2019.
        </p>
        <p className={styles.Item}>
          ––––– “The Patient Collator and the Philology of the Beyond: H.C. Hoskier and the New
          Testament,” 3–38 in The Future of New Testament Textual Scholarship: From H. C. Hoskier to
          the Editio Critica Maior and Beyond, edited by Garrick V. Allen. WUNT 417. Tübingen: Mohr
          Siebeck, 2019.
        </p>
        <p className={styles.Item}>
          ––––– “Titles in the New Testament Papyri.” <i>NTS</i> 68 (2022): 156–171.
        </p>
        <p className={styles.Item}>
          Allen, Garrick V., Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill Unkel, eds.{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics.</i>
          </AmazonSearchLink>{' '}
          Manuscripta Biblica 10. Boston: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          Assaël, Jacqueline. “La mort au pluriel ou la mort dans l’âme : Sur le pluriel de thanatos
          en 2 Co 1,10 dans le papyrus 46 et les manuscrits en minuscule.”{' '}
          <i>Études théologiques et religieuses</i> 91.1 (2016): 57–69.
        </p>
        <p className={styles.Item}>
          Barker, Don. “The Dating of New Testament Papyri.” <i>NTS</i> 57.4 (2011): 571–582.
        </p>
        <p className={styles.Item}>
          Beare, Frank W. “The Text of the Epistle to the Hebrews in P46.” <i>JBL</i> 63.4 (1944):
          379–396.
        </p>
        <p className={styles.Item}>
          Benoit, Pierre. “Le Codex Paulinien Chester Beatty.” <i>RB</i> 46 (1937): 58–82.
        </p>
        <p className={styles.Item}>
          Bokedal, Tomas{' '}
          <AmazonSearchLink>
            <i>
              The Formation and Significance of the Christian Biblical Canon: A Study in Text,
              Ritual and Interpretation.
            </i>
          </AmazonSearchLink>{' '}
          London: T&T Clark, 2014.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              Christ the Center: How the Rule of Faith, the Nomina Sacra, and Numerical Patterns
              Shape the Canon.
            </i>
          </AmazonSearchLink>{' '}
          Bellingham, WA: Lexham, 2023.
        </p>
        <p className={styles.Item}>
          Bonner, Campbell. “New Biblical Papyri at the University of Michigan.” <i>HTR</i> 25.2
          (1932): 205–206.
        </p>
        <p className={styles.Item}>
          Brady, E. “The Position of Romans in P46.” <i>ExpTim</i> 59.9 (1948): 249–250.
        </p>
        <p className={styles.Item}>
          Brown, Michelle P., ed.{' '}
          <AmazonSearchLink>
            <i>In the Beginning: Bibles before the Year 1000.</i>
          </AmazonSearchLink>{' '}
          Washington, D.C.: Smithsonian Institution, 2006.
        </p>
        <p className={styles.Item}>
          Burkitt, F. Crawford. “The Chester Beatty Papyri.” <i>JTS</i> 34.136 (1933): 363–368.
        </p>
        <p className={styles.Item}>
          Cantalamessa, Raniero. “Il papiro Chester Beatty III (P⁴⁶) e la tradizione indiretta di
          Hebr. 10,1.”<i>Aegyptus</i> 45.3/4 (1965): 194–215.
        </p>
        <p className={styles.Item}>
          Carlson, Stephen C. “&lsquo;For Sinai is a Mountain in Arabia:&rsquo; A Note on the Text
          of Galatians 4,25.”<i>ZNW</i> 105.1 (2014): 80–101.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Text of Galatians and Its History.</i>
          </AmazonSearchLink>{' '}
          WUNT II 385. Tübingen: Mohr Siebeck, 2015.
        </p>
        <p className={styles.Item}>
          Cavallo, Guglielmo. “Γράμματα Ἀλεξανδρίνα.”{' '}
          <i>Jahrbuch der österreichischen Byzantinistik</i> 24 (1975): 23–54.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              Il calamo e il papiro: La scrittura greca dall’età ellenistica ai primi secoli di
              Bizanzio
            </i>
          </AmazonSearchLink>{' '}
          Papyrologica Florentina 36. Firenze: Gonnelli, 2005.
        </p>
        <p className={styles.Item}>
          Chapa, Juan{' '}
          <AmazonSearchLink>
            <i>La transmisión textual del Nuevo Testamento: manuscritos, variantes y autoridad.</i>
          </AmazonSearchLink>{' '}
          Salamanca: Ediciones Sígueme, 2021.
        </p>
        <p className={styles.Item}>
          Childers, Jeff W. “The Georgian Version of the New Testament,” 293–327 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis.
            </i>
          </AmazonSearchLink>{' '}
          2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Cingolani, Sergio.{' '}
          <AmazonSearchLink>
            <i>
              Dizionario di Critica Testuale del Nuovo Testamento: Storia, canone, apocrifi,
              paleografia.
            </i>
          </AmazonSearchLink>{' '}
          Milan: San Paolo, 2008
        </p>
        <p className={styles.Item}>
          Clark, Kenneth W.{' '}
          <AmazonSearchLink>
            <i>A Descriptive Catalogue of Greek New Testament Manuscripts in America.</i>
          </AmazonSearchLink>{' '}
          Chicago: University of Chicago Press, 1937.
        </p>
        <p className={styles.Item}>
          ––––– “Note on the Beatty-Michigan Pauline Papyrus.” <i>JBL</i> 55.1 (1936): 83–84.
        </p>
        <p className={styles.Item}>
          Cole, Zachary J. “Myths about Copyists: The Scribes Who Copied our Earliest Manuscripts,”
          132–151 in{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism</i>
          </AmazonSearchLink>
          , edited by Elijah Hixson and Peter J. Gurry. Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>Numerals in Early Greek New Testament Manuscripts</i>
          </AmazonSearchLink>{' '}
          NTTSD 53. Leiden: Brill, 2017.
        </p>
        <p className={styles.Item}>
          ––––– “Scribal Corrections in Early Greek New Testament Manuscripts: The Fragments.”{' '}
          <i>TC</i> 28 (2023): 19–41.
        </p>
        <p className={styles.Item}>
          Collomp, Paul. “Les Papyri Chester Beatty: Observations bibliologiques.”{' '}
          <i>Revue d&#39;histoire et de philosophie religieuses</i> 14 (1934): 130–143.
        </p>
        <p className={styles.Item}>
          Comfort, Philip W.{' '}
          <AmazonSearchLink>
            <i>
              Encountering the Manuscripts: An Introduction to New Testament Paleography & Textual
              Criticism.
            </i>
          </AmazonSearchLink>{' '}
          Nashville: B&H Publishing, 2005.
        </p>
        <p className={styles.Item}>
          ––––– “New Reconstructions and Identifications of New Testament Papyri.” <i>NovT</i> 41.3
          (1999): 214–230.
        </p>
        <p className={styles.Item}>
          Comfort, Philip W. and David P. Barrett, eds.{' '}
          <AmazonSearchLink>
            <i>The Complete Text of the Earliest New Testament Manuscripts.</i>
          </AmazonSearchLink>{' '}
          Grand Rapids: Baker, 1999.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              The Text of the Earliest New Testament Greek Manuscripts: A Corrected, Enlarged
              Edition of The Complete Text of the Earliest New Testament Manuscripts.
            </i>
          </AmazonSearchLink>{' '}
          Wheaton, IL: Tyndale House, 2001.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Text of the Earliest New Testament Greek Manuscripts: Papyri 1–72.</i>
          </AmazonSearchLink>{' '}
          Vol. I. 2 vols. Grand Rapids, MI: Kregel Academic, 2019.
        </p>
        <p className={styles.Item}>
          Crisp, Simon. “P46 and Good as New: The Bearing of Manuscript Evidence on Decisions about
          Canon,” in{' '}
          <AmazonSearchLink>
            <i>Canon and Modern Bible Translation in Interconfessional Perspective</i>
          </AmazonSearchLink>
          , edited by Lénart J. de Regt. Istanbul: United Bible Societies, 2006.
        </p>
        <p className={styles.Item}>
          Debrunner, Albert. “Über einige Lesarten der Chester Beatty Papyri des Neuen Testamentes.”
          <i>ConBNT</i> 11 (1947): 33–49.
        </p>
        <p className={styles.Item}>
          Deuel, Leo.{' '}
          <AmazonSearchLink>
            <i>Testaments Of Time: Search For Lost Manuscripts And Records</i>
          </AmazonSearchLink>
          . London: Secker & Warburg, 1966.
        </p>
        <p className={styles.Item}>
          Dobschütz, Ernst von. &quot;Zur Liste der Neutestamentlichen Handschriften. IV&quot;{' '}
          <i>ZNW</i> 32 (1933): 185–206.
        </p>
        <p className={styles.Item}>
          Dormandy, Michael.{' '}
          <AmazonSearchLink>
            <i>
              Building a Book of Books: Textual Characteristics of the Early Greek Majuscule
              Pandects.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 54. Berlin: De Gruyter, 2024.
        </p>
        <p className={styles.Item}>
          Duff, Jeremy. “P46 and the Pastorals: A Misleading Consensus?”. <i>NTS</i> 44.4 (1998):
          578–590.
        </p>
        <p className={styles.Item}>
          Ebojo, Edgar B. &quot;A Scribe and His Manuscript: An Investigation into the Scribal
          Habits of Papyrus 46 (P. Chester Beatty II––P. Mich. Inv. 6238).&quot; PhD Thesis,
          University of Birmingham, 2014. (
          <a
            href="https://etheses.bham.ac.uk/id/eprint/4838/"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            UoB ETheses
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– “&lsquo;The Way I See It&rsquo;: P46 as a Paradigm for Reader-Response Criticism.”
          <i>BT</i> 60 (2009): 22–36
        </p>
        <p className={styles.Item}>
          ––––– “When Nonsense Makes Sense: Scribal Habits in the Space-intervals, Sense-pauses, and
          Other Visual Features in P46.” <i>BT</i> 64 (2013): 128–150
        </p>
        <p className={styles.Item}>
          Ehrman, Bart D. and Michael W. Holmes.{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis.
            </i>
          </AmazonSearchLink>{' '}
          2nd ed. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Elliott, J.K. “The Nature Of The Evidence Available For Reconstructuring The Text Of The
          New Testament In The Second Century,” 29–39 in{' '}
          <AmazonSearchLink>
            <i>New Testament Textual Criticism: The Application of Thoroughgoing Principles</i>
          </AmazonSearchLink>
          , edited by J.K. Elliott. NovTSup 137. Leiden: Brill, 2011.
        </p>
        <p className={styles.Item}>
          Epp, Eldon Jay. “It&apos;s All about Variants: A Variant-Conscious Approach to New
          Testament Textual Criticism.” <i>HTR</i> 100 (2007): 275–308.
        </p>
        <p className={styles.Item}>
          ––––– “Minor Textual Variants in Romans 16:7,” 123–141 in{' '}
          <AmazonSearchLink>
            <i>Transmission and Reception: New Testament Text-Critical and Exegetical Studies</i>
          </AmazonSearchLink>
          , edited by Jeff W. Childers and D.C. Parker. T&SIII 4. Piscataway, NJ: Gorgias, 2006.
        </p>
        <p className={styles.Item}>
          ––––– ““Textual Clusters: Their Past and Future in New Testament Textual Criticism,”
          519–577 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          ––––– “The Eclectic Method in New Testament Textual Criticism: Solution or Symptom?”{' '}
          <i>HTR</i> 69.3/4 (1976): 211–257.
        </p>
        <p className={styles.Item}>
          ––––– “The Multivalence of the Term ‘Original Text’ in New Testament Textual Criticism.”{' '}
          <i>HTR</i> 92.3 (1999): 245–281.
        </p>
        <p className={styles.Item}>
          ––––– “The Papyrus Manuscripts of the New Testament,” 1–39 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          ––––– “The Twentieth Century Interlude in New Testament Textual Criticism.” <i>JBL</i>{' '}
          93.3 (1974): 386–414.
        </p>
        <p className={styles.Item}>
          Eshbaugh, Howard. “Textual Variants and Theology: A Study of the Galatians Text of Papyrus
          46.” <i>JSNT</i> 2.3 (1979): 60–72.
        </p>
        <p className={styles.Item}>
          Estes, Joel D. “Reading for the Spirit of the Text: nomina sacra and πνεῦμα Language in
          P46.” <i>NTS</i> 61.4 (2015): 566–594.
        </p>
        <p className={styles.Item}>
          Falluomini, Carla.{' '}
          <AmazonSearchLink>
            <i>
              The Gothic Version of the Gospels and Pauline Epistles: Cultural Background,
              Transmission and Character
            </i>
          </AmazonSearchLink>
          . ANTF 46. Berlin: de Gruyter, 2015.
        </p>
        <p className={styles.Item}>
          ––––– “The Gothic Version of the New Testament,” 329–350 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Fewster, Gregory P. “Finding Your Place: Developing Cross-reference Systems in Late
          Antique Biblical Codices,” 155–179 in{' '}
          <AmazonSearchLink>
            <i>
              The Future of New Testament Textual Scholarship: From H. C. Hoskier to the Editio
              Critica Maior and Beyond
            </i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen. WUNT 417. Tübingen: Mohr Siebeck, 2019.
        </p>
        <p className={styles.Item}>
          Finegan, Jack.{' '}
          <AmazonSearchLink>
            <i>
              {' '}
              Encountering New Testament Manuscripts: A Working Introduction to Textual Criticism.
            </i>
          </AmazonSearchLink>{' '}
          Grand Rapids: Eerdmans, 1974.
        </p>
        <p className={styles.Item}>
          ––––– “The Original Form of the Pauline Collection.” <i>HTR</i> 49.2 (1956): 85–103.
        </p>
        <p className={styles.Item}>
          Finney, T.J. “A Proposed Reconstruction of Hebrews 7:28a in P46.” <i>NTS</i> 40 (1994):
          472-473.
        </p>
        <p className={styles.Item}>
          Fischer, Georg, Beate Köster, and Michael Welte. “Biblical Manuscripts.” In{' '}
          <i>Religion Past and Present, Volume 2 (Bia-Chr)</i>, edited by Hans Dieter Betz, Don
          Browning, Bernd Janowski, and Eberhard Jüngel. Leiden: Brill, 2011.
        </p>
        <p className={styles.Item}>
          Fisher, Alec. “Codex Augiensis is a Copy of the Greek Text of Codex Boernerianus.”{' '}
          <i>NTS</i> 70.2 (2024): 187–203.
        </p>
        <p className={styles.Item}>
          Flood II, David A. “Manuscripts of John of Damascus on Paul.” PhD Thesis, University of
          Edinburgh, 2024.
        </p>
        <p className={styles.Item}>
          Gamble, Harry Y. “The Formation of the Pauline Corpus,” 338–354 in{' '}
          <AmazonSearchLink>
            <i>The Oxford Handbook of Pauline Studies</i>
          </AmazonSearchLink>
          , edited by Matthew V. Novenson and R. Barry Matlock. Oxford: Oxford University Press,
          2022.
        </p>
        <p className={styles.Item}>
          Gathergood, Emily. “Papyrus 32 (Titus) as a Multi-text Codex: A New Reconstruction.”{' '}
          <i>NTS</i> 59.4 (2013): 588–606.
        </p>
        <p className={styles.Item}>
          Ghedini, Giacomo. “Nuovi Codici Biblici.” <i>La Scuola Cattolica</i> 60.2 (1932): 155–158.
        </p>
        <p className={styles.Item}>
          Giffin, Ryan Kristopher. “Paul Not Yet Justified? The Text of Philippians 3:12 in P46.”{' '}
          <i>TC</i> 25 (2020): 37–47.
        </p>
        <p className={styles.Item}>
          Giversen, Søren. “The Pauline Epistles on Papyrus,” 201–212 in{' '}
          <AmazonSearchLink>
            <i>
              Die Paulinische Literatur und Theologie / The Pauline Literature and Theology:
              Anlässlich der 50-jährigen Gründungs-Feier der Universität von Aarhus
            </i>
          </AmazonSearchLink>
          , edited by Sigfred Pederson. Teologiske Studier 7. Göttingen: Vandenhoeck & Ruprecht,
          1980.
        </p>
        <p className={styles.Item}>
          Griffin, Bruce W. &quot;The Paleographical Dating of P-46.&quot; Paper presented at the
          annual meeting of the Society of Biblical Literature. New Orleans, November 24, 1996.
        </p>
        <p className={styles.Item}>
          Guppy, Henry. “Notes and News: Chester Beatty Biblical Papyri.”{' '}
          <i>Bulletin of the John Rylands Library</i> 17.2 (1933): 196–197.
        </p>
        <p className={styles.Item}>
          Gurry, Peter J. and Elijah Hixson, eds.{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism.</i>
          </AmazonSearchLink>{' '}
          Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          Haelst, Joseph van.{' '}
          <AmazonSearchLink>
            <i>Catalogue des papyrus littéraires juifs et chrétiens</i>
          </AmazonSearchLink>
          . Série Papyrologie 1. Paris: Publications de la Sorbonne, 1976.
        </p>
        <p className={styles.Item}>
          Haines-Eitzen, Kim.{' '}
          <AmazonSearchLink>
            <i>
              Guardians of Letters: Literacy, Power, and the Transmitters of Early Christian
              Literature
            </i>
          </AmazonSearchLink>
          . Oxford: Oxford University Press, 2000.
        </p>
        <p className={styles.Item}>
          ––––– “The Social History of Early Christian Scribes,” 479–495 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Harris, Hall.{' '}
          <AmazonSearchLink>
            <i>The Descent of Christ: Ephesians 4:7-11 and Traditional Hebrew Imagery</i>
          </AmazonSearchLink>
          . Arbeiten zur Geschichte des antiken Judentums und des Urchristentums 32. Leiden: Brill,
          2018.
        </p>
        <p className={styles.Item}>
          Hatch, William H.P. “The Position of Hebrews in the Canon of the New Testament.”{' '}
          <i>HTR</i> 29.2 (1936): 133–151.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Principal Uncial Manuscripts of the New Testament</i>
          </AmazonSearchLink>
          . Vol. 2. Chicago: University of Chicago Press, 1939.
        </p>
        <p className={styles.Item}>
          Hayes, R.J. “Contemporary Collectors XVIII: The Chester Beatty Library.”{' '}
          <i>The Book Collector</i> 7.3 (1958): 253–264.
        </p>
        <p className={styles.Item}>
          Head, Peter M. “Additional Greek Witnesses to the New Testament (Ostraca, Amulets,
          Inscriptions, and Other Sources),” 429–460 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Heide, Martin. “Die alttestamentlichen Zitate der syrischen Peschitta im Hebräerbrief Kap.
          1–3,” 249–282 in{' '}
          <AmazonSearchLink>
            <i>Von der Septuaginta zum Neuen Testament: textgeschichtliche Erörterungen</i>
          </AmazonSearchLink>
          , edited by Martin Karrer, Siegfried Kreuzer, and Marcus Sigismund. ANTF 43. Berlin: De
          Gruyter, 2010.
        </p>
        <p className={styles.Item}>
          Hirunuma, Toshio{' '}
          <AmazonSearchLink>
            <i>The Papyri Bearing the New Testament Text.</i>
          </AmazonSearchLink>{' '}
          Vol. II. 3 vols. Osaka: Christian Bookshop, 1998.
        </p>
        <p className={styles.Item}>
          Hixson, Elijah. “Dating Myths, Part One: How We Determine the Ages of Manuscripts,” 90–109
          in{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism</i>
          </AmazonSearchLink>
          , edited by Elijah Hixson and Peter J. Gurry. Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          Holmes, Michael W. “Reasoned Eclecticism in New Testament Textual Criticism,” 771–802 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          ––––– “The Text of the Epistles Sixty Years After: An Assessment of Günther Zuntz’s
          Contribution to Text-Critical Methodology and History,” 89–113 in{' '}
          <AmazonSearchLink>
            <i>Transmission and Reception: New Testament Text-Critical and Exegetical Studies,</i>
          </AmazonSearchLink>{' '}
          edited by Jeff W. Childers and D.C. Parker, T&S III 4. Piscataway, NJ: Gorgias Press,
          2006.
        </p>
        <p className={styles.Item}>
          ––––– “The Text of P46: Evidence of the Earliest ‘Commentary’ on Romans?,” 189–206 in{' '}
          <AmazonSearchLink>
            <i>New Testament Manuscripts: Their Texts and Their World,</i>
          </AmazonSearchLink>{' '}
          edited by Thomas J. Kraus and Tobias Nicklas. TENTS 2. Leiden: Brill, 2006.
        </p>
        <p className={styles.Item}>
          ––––– “The Text of the Pauline Corpus,” 314–337 in{' '}
          <AmazonSearchLink>
            <i>The Oxford Handbook of Pauline Studies,</i>
          </AmazonSearchLink>{' '}
          edited by Matthew V. Novenson and R. Barry Matlock. Oxford: Oxford University Press, 2022.
        </p>
        <p className={styles.Item}>
          Hombert, Marcel. “Deux découvertes sensationnelles.” <i>Chronique d&#39;Égypte</i> 8.15
          (1933): 181–183.
        </p>
        <p className={styles.Item}>
          Hoskier, Hermann C.{' '}
          <AmazonSearchLink>
            <i>
              Appendix to an Article on the Chester Beatty Papyrus of the Pauline Epistles Known as
              P46 in the Journal of Theological Studies no. 150: Setting forth here in Supplementary
              Detail the Shorter Text of that Important Document.
            </i>
          </AmazonSearchLink>{' '}
          Oxford: Oxford University Press, 1937.
        </p>
        <p className={styles.Item}>
          ––––– “A Study of the Chester-Beatty Codex of the Pauline Epistles.” <i>JTS</i> 38 (1937):
          148–163.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>P46: Addenda et corrigenda</i>
          </AmazonSearchLink>{' '}
          Oxford: Oxford University Press, 1937.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              A Commentary on the Various Readings in the Text of the Epistle to the Hebrews in the
              Chester-Beatty Papyrus P46 (circa 200 A.D.).
            </i>
          </AmazonSearchLink>{' '}
          London: B. Quaritch, 1938.
        </p>
        <p className={styles.Item}>
          Houghton, H.A.G. “An Initial Selection of Manuscripts for the Editio Critica Maior of the
          Pauline Epistles,” 343–359 in{' '}
          <AmazonSearchLink>
            <i>
              The New Testament in Antiquity and Byzantium: Traditional and Digital Approaches to
              its Texts and Editing-A Festschrift for Klaus Wachtel
            </i>
          </AmazonSearchLink>
          , edited by H.A.G. Houghton, D. C. Parker, and Holger Strutwolf. ANTF 52. Berlin: De
          Gruyter, 2019.
        </p>
        <p className={styles.Item}>
          ––––– “The Use of the Latin Fathers for New Testament Textual Criticism.” 375–405 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Hurtado, Larry W.{' '}
          <AmazonSearchLink>
            <i>The Earliest Christian Artifacts: Manuscripts and Christian Origins.</i>
          </AmazonSearchLink>{' '}
          Grand Rapids: Eerdmans, 2006.
        </p>
        <p className={styles.Item}>
          ––––– “The New Testament in the Second Century: Text, Collections and Canon,” 3–27 in{' '}
          <AmazonSearchLink>
            <i>Transmission and Reception: New Testament Text-Critical and Exegetical Studies</i>
          </AmazonSearchLink>
          , edited by Jeff W. Childers and D.C. Parker. T&S III 4. Piscataway, NJ: Gorgias, 2006.
        </p>
        <p className={styles.Item}>
          Ito, Akio. “The Chester Beatty Biblical Papyri (P45, P46, P47)
          (チェスター・ビーティー新約聖書写本).”{' '}
          <i>Christ and the World: Bulletin of Tokyo Christian University (キリストと世界)</i> 27
          (2017): 62–83.
        </p>
        <p className={styles.Item}>
          Jang, Min Seok. “A Reconsideration of the Date of Papyrus 46.” PhD Diss., New Orleans
          Baptist Theological Seminary, 2010.
        </p>
        <p className={styles.Item}>
          Jellicoe, Sidney.{' '}
          <AmazonSearchLink>
            <i>The Septuagint and Modern Study</i>
          </AmazonSearchLink>
          . Oxford: Clarendon, 1968.
        </p>
        <p className={styles.Item}>
          Jongkind, Dirk. “Some Observations on the Relevance of the Early Byzantine Glossary of
          Paul for the Textual Criticism of the Corpus Paulinum.” <i>NovT</i> 53.4 (2011): 358–375.
        </p>
        <p className={styles.Item}>
          ––––– “TheText of the Pauline Corpus,” 216–231 in{' '}
          <AmazonSearchLink>
            <i>The Blackwell Companion to Paul</i>
          </AmazonSearchLink>
          , edited by Stephen Westerholm. Malden, MA: Wiley-Blackwell, 2011.
        </p>
        <p className={styles.Item}>
          Junack, Klaus, Eberhard Güting, Ursula Nimtz, and Klaus Witte.{' '}
          <AmazonSearchLink>
            <i>
              Das Neue Testament auf Papyrus II: Die Paulinischen Briefe, Teil 1: Röm, 1 Kor, 2 Kor.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 12. Berlin: de Gruyter, 1989.
        </p>
        <p className={styles.Item}>
          Karrer, Martin and Johannes de Vries. “Die Schriftzitate im ersten Christentum und die
          Textgeschichte der Septuaginta: Ein Wuppertaler Forschungsprojekt,” 311–357 in{' '}
          <AmazonSearchLink>
            <i>Text-Critical and Hermeneutical Studies in the Septuagint</i>
          </AmazonSearchLink>
          , edited by Johann Cook and Hermann-Josef Stipp. VTSup 157. Leiden: Brill, 2012.
        </p>
        <p className={styles.Item}>
          Karrer, Martin and Ulrich Schmid. “Old Testament Quotations in the New Testament and the
          Textual History of the Bible – the Wuppertal Research Project,” 155–196 in{' '}
          <AmazonSearchLink>
            <i>Von der Septuaginta zum Neuen Testament: textgeschichtliche Erörterungen</i>
          </AmazonSearchLink>
          , edited by Martin Karrer, Siegfried Kreuzer, and Marcus Sigismund. ANTF 43. Berlin: De
          Gruyter, 2010.
        </p>
        <p className={styles.Item}>
          Kenyon, Frederic G., ed.{' '}
          <AmazonSearchLink>
            <i>Books and Readers in Ancient Greece and Rome.</i>
          </AmazonSearchLink>{' '}
          Oxford: Clarendon, 1932. (2nd ed. Oxford: Clarendon, 1951.)
        </p>
        <p className={styles.Item}>
          ––––– <i>La Documentation Catholique</i> XXVII (1932).
        </p>
        <p className={styles.Item}>
          ––––– “New Light on the Text of the Bible.”{' '}
          <i>Discovery: A Monthly Popular Journal of Knowledge</i> 14, no. 167 (1933): 331–334.
        </p>
        <p className={styles.Item}>
          ––––– “New Biblical Texts.” <i>Discovery: A Monthly Popular Journal of Knowledge</i>{' '}
          16.186 (1935): 157–161.
        </p>
        <p className={styles.Item}>
          ––––– “Nomina Sacra in the Chester Beatty Papyri.” <i>Aegyptus</i> 13.1/2 (1933): 5–10.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>Recent Developments in the Textual Criticism of the Greek Bible.</i>
          </AmazonSearchLink>{' '}
          The Schweich Lectures of the British Academy 1932. London: Oxford University Press, 1933.
        </p>
        <p className={styles.Item}>
          ––––– “Recent Developments in the Textual Criticism of the Greek Bible.”{' '}
          <i>Journal of the Transactions of the Victoria Institute</i> 65 (1933): 175–193.
        </p>
        <p className={styles.Item}>
          ––––– “The Chester Beatty Biblical Papyri.” <i>Gnomon</i> 8.1 (1932): 46–49.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              The Chester Beatty Biblical Papyri, Fasciculus I: General Introduction with Plates.
            </i>
          </AmazonSearchLink>{' '}
          London: Emery Walker, 1933.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              The Chester Beatty Biblical Papyri, Fasciculus III: Pauline Epistles and Revelation,
              Text.
            </i>
          </AmazonSearchLink>{' '}
          London: Emery Walker, 1934.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              The Chester Beatty Biblical Papyri, Fasciculus III, Supplement: Pauline Epistles,
              Text.
            </i>
          </AmazonSearchLink>{' '}
          London: Emery Walker, 1936.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              The Chester Beatty Biblical Papyri, Fasciculus III, Supplement: Pauline Epistles,
              Plates.
            </i>
          </AmazonSearchLink>{' '}
          London: Emery Walker, 1937.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Story of the Bible: A Popular Account of How it Came to Us</i>
          </AmazonSearchLink>
          . London: John Murray, 1936.
        </p>
        <p className={styles.Item}>
          ––––– “The Text of the Bible: A New Discovery—More Papyri from Egypt.” <i>The Times</i>,
          19 November 1931.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Text of the Greek Bible: A Students Handbook. Studies in Theology.</i>
          </AmazonSearchLink>{' '}
          London: Duckworth, 1937.
        </p>
        <p className={styles.Item}>
          Kenyon, Frederic G. and Arthur W. Adams.{' '}
          <AmazonSearchLink>
            <i>Our Bible and the Ancient Manuscripts</i>
          </AmazonSearchLink>
          . 5th ed. London: Harper & Row, 1958.
        </p>
        <p className={styles.Item}>
          Kilpatrick, G.D. “The Chester Beatty Papyrus P46 and Hebrews XI.4.” <i>JTS</i> 42.165/6
          (1941): 68–69.
        </p>
        <p className={styles.Item}>
          Kim, Kyu Seop. “The Pauline Corpus in Light of Ancient Editorial Practice: A Theory of
          ‘the Two-Volume Archetype’.” <i>Canon & Culture</i> 16.1 (2022): 107–144.
        </p>
        <p className={styles.Item}>
          Kim, Young K. “Palaeographical Dating of P46 to the Later First Century.” <i>Bib</i> 69
          (1988): 248–257.
        </p>
        <p className={styles.Item}>
          Köster, Beate, Bruce M. Metzger, Erroll F. Rhodes, and Rudolf Smend. “Bible Manuscripts
          and Editions” in{' '}
          <AmazonSearchLink>
            <i>Encyclopedia of Christianity Online</i>
          </AmazonSearchLink>
          , edited by John Mbiti. Leiden: Brill, 2011.
        </p>
        <p className={styles.Item}>
          Kraus, Thomas J. “Ad fontes—The Benefit of the Consultation of Original Manuscripts as for
          Instance P.Vindob.G 31974,” 25–45 in{' '}
          <AmazonSearchLink>
            <i>
              Ad fontes: Original Manuscripts and Their Significance for Studying Early Christianity
              — Selected Essays
            </i>
          </AmazonSearchLink>
          , edited by Thomas J. Kraus. TENTS 3. Leiden: Brill, 2007.
        </p>
        <p className={styles.Item}>
          Lagrange, Marie-Joseph. “Bulletin.” <i>RB</i> 41.3 (1932): 453–454.
        </p>
        <p className={styles.Item}>
          ––––– “Bulletin.” <i>RB</i> 44.4 (1935): 625–629.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>Critique textuelle II: La critique rationelle</i>
          </AmazonSearchLink>{' '}
          Paris: Gabalda, 1935.
        </p>
        <p className={styles.Item}>
          ––––– “Les Papyrus Chester Beatty pour les épîtres de S. Paul et l’Apocalypse.” <i>RB</i>{' '}
          43, no. 4 (1934): 481–493.
        </p>
        <p className={styles.Item}>
          Lake, Kirsopp and Silva Lake. “Some Recent Discoveries.” <i>Religion in Life</i> 5.1
          (1936): 89–102.
        </p>
        <p className={styles.Item}>
          Lang, Friedrich G. “Stichometry” in{' '}
          <AmazonSearchLink>
            <i>Religion Past and Present, Volume 12 (Sif-Tog)</i>
          </AmazonSearchLink>
          , edited by Hans Dieter Betz, Don Browning, Bernd Janowski, and Eberhard Jüngel. Leiden:
          Brill, 2012.
        </p>
        <p className={styles.Item}>
          Lanier, Gregory R. “Dating Myths, Part Two: How Later Manuscripts Can Be Better
          Manuscripts,” 110–131 in{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism</i>
          </AmazonSearchLink>
          , edited by Elijah Hixson and Peter J. Gurry. Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          Lietzmann, D. Hans. “Zur Würdigung des Chester-Beatty-Papyrus der Paulusbriefe.”{' '}
          <i>Sitzungsberichte der preussischen Akademie der Wissenschaften</i> 25 (1934): 774–782.
        </p>
        <p className={styles.Item}>
          Lockwood, Wilfrid.{' '}
          <AmazonSearchLink>
            <i>The Word of God: Biblical Manuscripts at the Chester Beatty Library</i>
          </AmazonSearchLink>
          . Dublin: Chester Beatty Library, 1987.
        </p>
        <p className={styles.Item}>
          Maldfeld, Georg. “Die griechischen Handschriftenbruchstücke des Neuen Testamentes auf
          Papyrus.” <i>ZNW</i> 42.1 (1949): 228–253.
        </p>
        <p className={styles.Item}>
          Malik, Peter. “A Fresh Look at P.Beatty III (P47): Towards an Integrative Study of an
          Early Christian Codex.” <i>APF</i> 62.1 (2016): 67–77.
        </p>
        <p className={styles.Item}>
          ––––– “Myths about Copying: The Mistakes and Corrections Scribes Made,” 152–170 in{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism</i>
          </AmazonSearchLink>
          , edited by Elijah Hixson and Peter J. Gurry. Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>P.Beatty III (P47): The Codex, Its Scribe, and Its Text.</i>
          </AmazonSearchLink>{' '}
          NTTSD 52. Leiden: Brill, 2017.
        </p>
        <p className={styles.Item}>
          ––––– “Rid Us (Not) of the Temptation: A Note on the Text of Hebrews 11.37.” <i>JSNT</i>{' '}
          44.4 (2022): 580-589.
        </p>
        <p className={styles.Item}>
          Man, Loretta H.Y. “The Textual Significance of Corrected Readings in the Evaluation of the
          External Evidence: Romans 5,1 as a Test Case.” <i>ZNW</i> 107.1 (2016): 70–93.
        </p>
        <p className={styles.Item}>
          McCollum, Joey. “Likelihood Calculations for Reconstructed Lacunae and Papyrus 46’s Text
          of Ephesians 6:19.” <i>Digital Scholarship in the Humanities</i> 38.2 (2023): 647–657.
        </p>
        <p className={styles.Item}>
          ––––– “Textual Criticism in the Gaps: The Likelihood of P46’s Readings in Galatians 3:1
          and 4:17, Hebrews 11:4, and Philippians 1:1.” <i>NovT</i> 66 (2024): 257–278.
        </p>
        <p className={styles.Item}>
          McCown, C.C. “Codex and Roll in the New Testament.” <i>HTR</i> 34.4 (1941): 219–249.
        </p>
        <p className={styles.Item}>
          ––––– “The Earliest Christian Books.” <i>The Biblical Archaeologist</i> 6.2 (1943): 21–31.
        </p>
        <p className={styles.Item}>
          McGing, Brian. “Papyrology in its Second Century, and the Chester Beatty,” 7–17 in{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics</i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen, Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill
          Unkel. Manuscripta Biblica 10. Berlin: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          McLay, Tim. “Chester Beatty Papyri,” 234 in{' '}
          <AmazonSearchLink>
            <i>Eerdmans Dictionary of the Bible</i>
          </AmazonSearchLink>
          , edited by David N. Freedman. Grand Rapids: Eerdmans, 2019.
        </p>
        <p className={styles.Item}>
          Meade, John D. “Myths about Canon: What the Codex Can and Can’t Tell Us,” 253–277 in{' '}
          <AmazonSearchLink>
            <i>Myths and Mistakes in New Testament Textual Criticism</i>
          </AmazonSearchLink>
          , edited by Elijah Hixson and Peter J. Gurry. Downers Grove, IL: IVP Academic, 2019.
        </p>
        <p className={styles.Item}>
          Mene, Florenc. “Nomina Sacra in the Corpus Paulinum in the First Millennium: The Textual
          and Visual Transmission of θεοϲ, κυριοϲ, ιηϲουϲ, χριϲτοϲ, and υιοϲ in the Papyri and
          Majuscules of Romans, 1 Corinthians, Philemon, and Hebrews.” PhD Thesis, University of
          Edinburgh, 2022.
        </p>
        <p className={styles.Item}>
          Merell, Jan.{' '}
          <AmazonSearchLink>
            <i>Papyry a kritika novozákonního textu.</i>
          </AmazonSearchLink>{' '}
          Prague: Dědictví sv. Prokopa, 1939.
        </p>
        <p className={styles.Item}>
          Merk, Augustinus. “Novi Codices Sanctae Scripturae.” <i>Bib</i> 13.1 (1932): 118–120.
        </p>
        <p className={styles.Item}>
          Metzger, Bruce M. “A List of Greek Papyri of the New Testament.” <i>ExpTim</i> 59.3
          (1947): 80–81.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>A Textual Commentary on the Greek New Testament</i>
          </AmazonSearchLink>
          . 2nd ed. Stuttgart: Deutsche Bibelgesellschaft, 1994.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>Manuscripts of the Greek Bible: An Introduction to Greek Palaeography.</i>
          </AmazonSearchLink>{' '}
          Oxford: Oxford University Press, 1981.
        </p>
        <p className={styles.Item}>
          ––––– “Recently Published Greek Papyri of the New Testament.”{' '}
          <i>The Biblical Archaeologist</i> 10.2 (1947): 25–44.
        </p>
        <p className={styles.Item}>
          Metzger, Bruce M. and Bart D. Ehrman.{' '}
          <AmazonSearchLink>
            <i>The Text of the New Testament: Its Transmission, Corruption, and Restoration</i>
          </AmazonSearchLink>
          . 4th ed. Oxford: Oxford University Press, 2005.
        </p>
        <p className={styles.Item}>
          Milligan, George.{' '}
          <AmazonSearchLink>
            <i>The New Testament and Its Transmission</i>
          </AmazonSearchLink>
          . London: Hodder & Stoughton, 1932.
        </p>
        <p className={styles.Item}>
          Min, Kyoung Shik.{' '}
          <AmazonSearchLink>
            <i>
              Die früheste Überlieferung des Matthäusevangeliums (bis zum 3./4. Jh.): Edition und
              Untersuchung
            </i>
          </AmazonSearchLink>
          . ANTF 34. Berlin: de Gruyter, 2005.
        </p>
        <p className={styles.Item}>
          ––––– “Textual-Critical Observations on Recently Published Oxyrhynchus NT Papyri: P119,
          P120, P121, P122.” <i>Journal of Biblical Text Research</i> 33 (2013): 54–76.
        </p>
        <p className={styles.Item}>
          Montevecchi, Orsolina.{' '}
          <AmazonSearchLink>
            <i>La papirologia</i>
          </AmazonSearchLink>
          . Ristampa riv. e corr. con addenda ed. Milan: Vita e Pensiero, 1988.
        </p>
        <p className={styles.Item}>
          Mowry, Lucetta. “The Early Circulation of Paul’s Letters.” <i>JBL</i> 63.2 (1944): 73–86.
        </p>
        <p className={styles.Item}>
          Mugridge, Alan.{' '}
          <AmazonSearchLink>
            <i>Copying Early Christian Texts: A Study of Scribal Practice.</i>
          </AmazonSearchLink>{' '}
          WUNT II 362. Tübingen: Mohr Siebeck, 2016.
        </p>
        <p className={styles.Item}>
          Niccum, Curt. &quot;Hoskier and His (Per)Version of the Ethiopic,&quot; 265–281 in{' '}
          <AmazonSearchLink>
            <i>
              The Future of New Testament Textual Scholarship: From H. C. Hoskier to the Editio
              Critica Maior and Beyond
            </i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen. WUNT 417. Tübingen: Mohr Siebeck, 2019.
        </p>
        <p className={styles.Item}>
          Nongbri, Brent. “A Papyrus Codex of Paul’s Letters in Greek: Another Look at PSI XIV 1373
          (P65) and P.Yale I 2 + II 86 (P49).” <i>NovT</i> 66.4 (2024): 499–514.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>God’s Library: The Archaeology of the Earliest Christian Manuscripts</i>
          </AmazonSearchLink>
          . New Haven: Yale, 2018.
        </p>
        <p className={styles.Item}>
          ––––– “The Acquisition of the University of Michigan’s Portion of the Chester Beatty
          Biblical Papyri and a New Suggested Provenance.” <i>APF</i> 60.1 (2014): 93–116.
        </p>
        <p className={styles.Item}>
          ––––– “The Construction and Contents of the Beatty-Michigan Pauline Epistles Codex (𝔓⁴⁶).”{' '}
          <i>NovT</i> 64.3 (2022): 388–407.
        </p>
        <p className={styles.Item}>
          ––––– “The Use and Abuse of P52: Papyrological Pitfalls in the Dating of the Fourth
          Gospel.” <i>HTR</i> 98.1 (2005): 23–48.
        </p>
        <p className={styles.Item}>
          ––––– “Two Neglected Textual Variants in Philippians 1.” <i>JBL</i> 128.4 (2009): 803–808.
        </p>
        <p className={styles.Item}>
          O&apos;Callaghan, José. “Verso le origini del Nuovo Testamento.”{' '}
          <i>La Civiltà cattolica</i> 3321 (1988): 269–272.
        </p>
        <p className={styles.Item}>
          Orsini, Pasquale and Willy Clarysse. &quot;Early New Testament Manuscripts and Their
          Dates: A Critique of Theological Palaeography.&quot; <i>ETL</i> 88.4 (2012): 443–474.
        </p>
        <p className={styles.Item}>
          Paap, A.H.R.E.{' '}
          <AmazonSearchLink>
            <i>
              Nomina sacra in the Greek Papyri of the First Five Centuries A.D.: The Sources and
              Some Deductions
            </i>
          </AmazonSearchLink>{' '}
          Leiden: Brill, 1959.
        </p>
        <p className={styles.Item}>
          Parker, D.C. “The Development of Textual Criticism Since B. H. Streeter.” <i>NTS</i> 24.1
          (1977): 149–162.
        </p>
        <p className={styles.Item}>
          ––––– “The Majuscule Manuscripts of the New Testament,” 41–68 in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis
            </i>
          </AmazonSearchLink>
          . 2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42. Leiden: Brill, 2013.
        </p>
        <p className={styles.Item}>
          Peri, Alessandra. “Il codice più antico delle epistole paoline: un’ipotesi,” 9–20 in{' '}
          <AmazonSearchLink>
            <i>
              &quot;Sit liber gratus quem servulus est operatus&quot;: studi in onore di Alessandro
              Pratesi per il suo 90° compleanno,
            </i>
          </AmazonSearchLink>{' '}
          edited by Paolo Cherubini and Giovanna Nicolaj, Vol. 1. 2 vols. Littera antiqua 19.
          Vatican City: Scuola Vaticana di Paleografia, Diplomatica e Archivistica, 2012.
        </p>
        <p className={styles.Item}>
          Peterson, Jacob W. “See With What Variable Letter Sizes I Write: A Response to William
          Varner on Gal 6:11 in Papyrus 46.” <i>TC: A Journal of Biblical Textual Criticism</i> 29
          (2024): 173–182. (
          <a
            href="https://jbtc.org/v29/TC_Peterson.pdf"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– &quot;GA 1739: A Monk, His Manuscript, and the Text of Paul&apos;s Letters.&quot;
          PhD Thesis, University of Edinburgh, 2020. (
          <a
            href="http://dx.doi.org/10.7488/era/528"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            doi.org/10.7488/era/528
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– “An Updated Correction List for Chester Beatty BP II + P.Mich. Inv. 6238
          (Gregory-Aland Papyrus 46 [𝔓<sup>46</sup>]).”{' '}
          <i>Bulletin of the American Society of Papyrologists</i> 56 (2019): 173–195. (
          <a
            href="http://doi.org/10.2143/BASP.56.0.3286655"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            doi.org/10.2143/BASP.56.0.3286655
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– “Patterns of Correction as Paratext: A New Approach with Papyrus 46 as a Test Case”
          in{' '}
          <AmazonSearchLink>
            <i>
              The Future of New Testament Textual Scholarship: From H. C. Hoskier to the Editio
              Critica Maior and Beyond
            </i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen. WUNT I 417. Tübingen: Mohr Siebeck, 2019. (ISBN:
          9783161566622;{' '}
          <a
            href="https://doi.org/10.1628/978-3-16-156663-9"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            doi.org/10.1628/978-3-16-156663-9
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– “Reevaluating the Corrections and Later Hands in Papyrus 46.” Paper delivered at the
          Herman Hoskier and the Future of Textual Scholarship on the Bible Conference at Dublin
          City University, Dublin, Ireland, August 2017.
        </p>
        <p className={styles.Item}>
          ––––– “New Readings in Papyrus 46.” Paper delivered in the Working with Biblical
          Manuscripts program unit, Society of Biblical Literature International Meeting, Seoul,
          South Korea, 5 July 2016.
        </p>
        <p className={styles.Item}>
          ––––– “New Readings in Colossians in Papyrus 46.” ThM Thesis, Dallas Theological Seminary,
          2015.
        </p>
        <p className={styles.Item}>
          Pickering, Stuart R. “The Dating of the Chester Beatty-Michigan Codex of the Pauline
          Epistles (P46),” 216–227 in{' '}
          <AmazonSearchLink>
            <i>
              Ancient History in a Modern University, Vol. 2: Early Christianity, Late Antiquity,
              and Beyond
            </i>
          </AmazonSearchLink>{' '}
          edited by T.W. Hillard, R.A. Kearsley, C.E.V. Nixon, and A.M. Hobbs. Grand Rapids:
          Eerdmans, 1998.
        </p>
        <p className={styles.Item}>
          Pietersma, Albert. “Chester Beatty Papyri,” 901–903 in{' '}
          <AmazonSearchLink>
            <i>The Anchor Bible Dictionary</i>
          </AmazonSearchLink>
          . Volume 1. A–C. Vol., edited by David N. Freedman. New York: Doubleday; 1992.
        </p>
        <p className={styles.Item}>
          Porter, Stanley E. “P.Oxy. 744.4 and Colossians 3,9.” <i>Bib</i> 73.4 (1992): 565–567.
        </p>
        <p className={styles.Item}>
          Price, Ira Maurice.{' '}
          <AmazonSearchLink>
            <i>
              The Ancestry of Our English Bible: An Account of Manuscripts, Texts, and Versions of
              the Bible
            </i>
          </AmazonSearchLink>
          . 9th ed. New York: Harper, 1934.
        </p>
        <p className={styles.Item}>
          Quinn, Jerome D. “P46–The Pauline Canon?”. <i>CBQ</i> 36 (1974): 379–385.
        </p>
        <p className={styles.Item}>
          Reece, Steve.{' '}
          <AmazonSearchLink>
            <i>
              Paul&apos;s Large Letters: Paul&apos;s Autographic Subscription in the Light of
              Ancient Epistolary Conventions
            </i>
          </AmazonSearchLink>
          . LNTS 561. London: T&T Clark, 2016.
        </p>
        <p className={styles.Item}>
          Ritmeyer, Kathleen. “How an American Coal Miner Acquired Scared Biblical Papyri.”{' '}
          <i>BRev</i> 18.4 (2002): 33–37.
        </p>
        <p className={styles.Item}>
          Rodenbiker, Kelsie G. “Scribal “Faithfulness” and the Text-Critical Imaginary,” 107–120 in{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics</i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen, Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill
          Unkel. Manuscripta Biblica 10. Boston: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          Rose-Beers, Kristine. “The Threads that Bind: Evidence of the Early Codex Structure in
          Chester Beatty’s Papyri,” 121–142 in{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics</i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen, Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill
          Unkel. Manuscripta Biblica 10. Boston: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          Royse, James R.{' '}
          <AmazonSearchLink>
            <i>Scribal Habits in Early Greek New Testament Papyri.</i>
          </AmazonSearchLink>{' '}
          NTTSD 36. Leiden: Brill, 2008.
        </p>
        <p className={styles.Item}>
          ––––– “Scribal Tendencies in the Transmission of the Text of the New Testament,” 461–478
          in{' '}
          <AmazonSearchLink>
            <i>
              The Text of the New Testament in Contemporary Research: Essays on the Status
              Quaestionis.
            </i>
          </AmazonSearchLink>{' '}
          2nd ed., edited by Bart D. Ehrman and Michael W. Holmes. NTTSD 42, 2013.
        </p>
        <p className={styles.Item}>
          ––––– “The Early Text of Paul (and Hebrews),” 175–203 in{' '}
          <AmazonSearchLink>
            <i>The Early Text of the New Testament.</i>
          </AmazonSearchLink>{' '}
          edited by Charles E. Hill and Michael J. Kruger. Oxford: Oxford University Press, 2012.
        </p>
        <p className={styles.Item}>
          Salgado, Denis L. “Textual Tradition of Romans in the Greek Lectionaries (9th–13th
          Century).” PhD Thesis, University of Edinburgh, 2024.
        </p>
        <p className={styles.Item}>
          Sanders, Henry A., ed.{' '}
          <AmazonSearchLink>
            <i>A Third-Century Papyrus Codex of the Epistles of Paul</i>
          </AmazonSearchLink>
          . University of Michigan Studies Humanistic Series 38. Ann Arbor: University of Michigan
          Press, 1935.
        </p>
        <p className={styles.Item}>
          Schippers, R. “De papyrusfragmenten van I en II Thessalonicenzen.”{' '}
          <i>Gereformeerd Theologisch Tijdschrift</i> 57 (1957): 121–127.
        </p>
        <p className={styles.Item}>
          Schmid, Ulrich.{' '}
          <AmazonSearchLink>
            <i>
              Marcion und sein Apostolos: Rekonstruktion und historische Einordnung der
              marcionitischen Paulusbriefausgabe
            </i>
          </AmazonSearchLink>
          . ANTF 25. Berlin: de Gruyter, 1995.
        </p>
        <p className={styles.Item}>
          Schmidt, Carl. “Die neuesten Bibelfunde aus Ägypten.” <i>ZNW</i> 30.3 (1931): 285–293.
        </p>
        <p className={styles.Item}>
          Schnabel, Eckhard J.{' '}
          <AmazonSearchLink>
            <i>Der erste Brief des Paulus an die Korinther</i>
          </AmazonSearchLink>
          . Historisch-Theologische Auslegung 3. Witten: SCM R. Brockhaus, 2006.
        </p>
        <p className={styles.Item}>
          Schofield, Ellwood M. “The Papyrus Fragments of the Greek New Testament.” PhD Thesis,
          Southern Baptist Theological Seminary, 1936.
        </p>
        <p className={styles.Item}>
          Seesemann, Heinrich. “Der Chester-Beatty Papyrus 46 und der Paulustext des Clemens
          Alexandrinus.” <i>ZNW</i> 36 (1937): 90–97.
        </p>
        <p className={styles.Item}>
          ––––– “Die Bedeutung des Chester-Beatty Papyrus für die Textkritik des Paulusbriefe.”{' '}
          <i>Theologische Blätter</i> 16 (1937): 92–97.
        </p>
        <p className={styles.Item}>
          Sharp, Daniel B. and Brent Nongbri. “The Bodmer Papyri and the Chester Beatty,” 37–50 in{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics</i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen, Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill
          Unkel. Manuscripta Biblica 10. Berlin: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          Skeat, T.C. “Did Paul Write to &rsquo;Bishops and Deacons&lsquo; at Philippi? A Note on
          Philippians 1:1.” <i>NovT</i> 37, no. 1 (1995): 12-15.
        </p>
        <p className={styles.Item}>
          ––––– “The Length of the Standard Papyrus Roll and the Cost-Advantage of the Codex.”{' '}
          <i>ZPE</i> 45 (1982): 169–175.
        </p>
        <p className={styles.Item}>
          Smothers, Edgar R. “Les papyrus Beatty de la Bible grecque.”{' '}
          <i>Recherches de science religieuse</i> 24 (1934): 12–34.
        </p>
        <p className={styles.Item}>
          Sparks, H.F.D. “The Order of the Epistles in P46.” <i>JTS</i> 42, no. 167/8 (1941):
          180–181.
        </p>
        <p className={styles.Item}>
          Stevens, Chris S.{' '}
          <AmazonSearchLink>
            <i>
              History of the Pauline Corpus in Texts, Transmissions and Trajectories: A Textual
              Analysis of Manuscripts from the Second to the Fifth Century
            </i>
          </AmazonSearchLink>
          . TENTS 14. Leiden: Brill, 2020.
        </p>
        <p className={styles.Item}>
          Swanson, Reuben J., ed.{' '}
          <AmazonSearchLink>
            <i>
              New Testament Greek Manuscripts: Variant Readings Arranged in Horizontal Lines against
              Codex Vaticanus: Galatians.
            </i>
          </AmazonSearchLink>{' '}
          Wheaton, IL: Tyndale House Publishers, 1999.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              New Testament Greek Manuscripts: Variant Readings Arranged in Horizontal Lines against
              Codex Vaticanus: Romans.
            </i>
          </AmazonSearchLink>{' '}
          Wheaton, IL: Tyndale House Publishers, 2001.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              New Testament Greek Manuscripts: Variant Readings Arranged in Horizontal Lines against
              Codex Vaticanus: 1 Corinthians.
            </i>
          </AmazonSearchLink>{' '}
          Wheaton, IL: Tyndale House Publishers, 2003.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>
              New Testament Greek Manuscripts: Variant Readings Arranged in Horizontal Lines against
              Codex Vaticanus: 2 Corinthians.
            </i>
          </AmazonSearchLink>{' '}
          Wheaton, IL: Tyndale House Publishers, 2005.
        </p>
        <p className={styles.Item}>
          Tagami, Mark H. “A Textual Analysis of the Manuscripts Comprising Family 1739 in Hebrews.”
          PhD Dissertations, New Orleans Baptist Theological Seminary, 2007.
        </p>
        <p className={styles.Item}>
          Tasker, R.V.G. “The Text of the &lsquo;Corpus Paulinum&rsquo;.” <i>NTS</i> 1 (1955):
          180–191.
        </p>
        <p className={styles.Item}>
          Tichý, Ladislav. “What Do the Variants of P46 Say?: Tested on 1 Corinthians and
          Galatians,” 241–251 in{' '}
          <AmazonSearchLink>
            <i>
              The Process of Authority: The Dynamics in Transmission and Reception of Canonical
              Texts
            </i>
          </AmazonSearchLink>
          , edited by Jan Dušek and Jan Roskovec. Deuterocanonical and Cognate Literature Studies
          27. Berlin: De Gruyter, 2016.
        </p>
        <p className={styles.Item}>
          Trobisch, David.{' '}
          <AmazonSearchLink>
            <i>
              Die Entstehung der Paulusbriefsammlung: Studien zu den Anfängen christlicher
              Publizistik.
            </i>
          </AmazonSearchLink>{' '}
          Novum Testamentum et Orbis Antiquus 10. Göttingen: Vandenhoeck & Ruprecht, 1987.
        </p>
        <p className={styles.Item}>
          ––––– “Structural Markers in New Testament Manuscripts: With Special Attention to
          Observations in Codex Boernerianus (G 012) and Papyrus 46 of the Letters of Paul,” 177–190
          in{' '}
          <AmazonSearchLink>
            <i>Layout Markers in Biblical Manuscripts and Ugaritic Tablets.</i>
          </AmazonSearchLink>{' '}
          Pericope 5. Leiden: Brill, 2005.
        </p>
        <p className={styles.Item}>
          Turner, Eric G.{' '}
          <AmazonSearchLink>
            <i>The Typology of the Early Codex</i>
          </AmazonSearchLink>{' '}
          Pennsylvania: University of Pennsylvania Press, 1977.
        </p>
        <p className={styles.Item}>
          Unkel, Jill. “An Old Story Retold: The Acquisition of the Chester Beatty Biblical Papyri,”
          51–81 in{' '}
          <AmazonSearchLink>
            <i>The Chester Beatty Biblical Papyri at Ninety: Literature, Papyrology, Ethics</i>
          </AmazonSearchLink>
          , edited by Garrick V. Allen, Usama Gad, Kelsie G. Rodenbiker, Anthony P. Royle, and Jill
          Unkel. Manuscripta Biblica 10. Boston: De Gruyter, 2023.
        </p>
        <p className={styles.Item}>
          Vaganay, Léon and Christian-Bernard Amphoux.{' '}
          <AmazonSearchLink>
            <i>An introduction to New Testament textual criticism</i>
          </AmazonSearchLink>
          . 2nd rev. and updated ed. Translated by Jenny Heimerdinger. Cambridge: Cambridge
          University Press, 1991.
        </p>
        <p className={styles.Item}>
          Varner, William. “Can Papyri Correspondence Help Us to Understand Paul&apos;s “Large
          Letters” in Galatians?” 146–171 in{' '}
          <AmazonSearchLink>
            <i>
              Studies on the Paratextual Features of Early New Testament Manuscripts: Texts and
              Editions of the New Testament
            </i>
          </AmazonSearchLink>
          , edited by Stanley E. Porter, Chris S. Stevens, and Daniel I. Yoon. TENTS 16. Leiden:
          Brill, 2023.
        </p>
        <p className={styles.Item}>
          Vries, Johannes de. “The Textual History of the Scriptural Quotations in the New
          Testament: An Examination of Papyrus 46,” 79–92 in{' '}
          <AmazonSearchLink>
            <i>Textual History and the Reception of Scripture in Early Christianity</i>
          </AmazonSearchLink>
          , edited by Johannes de Vries and Martin Karrer. SBLSCS 60. Atlanta: Society of Biblical
          Literature, 2013.
        </p>
        <p className={styles.Item}>
          Wachtel, Klaus and Klaus Witte.{' '}
          <AmazonSearchLink>
            <i>
              Das Neue Testament auf Papyrus II: Die Paulinischen Briefe, Teil 2: Gal, Eph, Phil,
              Kol, 1 u. 2 Thess, 1 u 2 Tim, Tit, Phlm, Hebr.
            </i>
          </AmazonSearchLink>{' '}
          ANTF 22. Berlin: de Gruyter, 1994.
        </p>
        <p className={styles.Item}>
          Wallace, Daniel B. “Review of Paleographical Dating of P46 to the Later First Century by
          Young K. Kim.” <i>BSac</i> 146 (1989): 451–452.
        </p>
        <p className={styles.Item}>
          Waltz, Robert B. &quot;NT Manuscripts - Papyri - P46.&quot; (
          <a
            href="https://www.skypoint.com/members/waltzmn/ManuscriptsPapyri.html#P46"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          ––––– &quot;The Bible In History: A Chronological and Biological Guide to the Hebrew and
          Greek Testaments.&quot; 2013. (
          <a
            href="https://books.google.co.uk/books?id=3tWMmH9LRcYC&printsec=frontcover&source=gbs_ge_summary_r&cad=0#v=onepage&q&f=false"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            Google Books
          </a>
          )
        </p>
        <p className={styles.Item}>
          Weiss, Hans-Friedrich.{' '}
          <AmazonSearchLink>
            <i>Der Brief an die Hebräer</i>
          </AmazonSearchLink>
          . 15th (1. Aufl. dieser Auslegung) ed. Kritisch-exegetischer Kommentar über das Neue
          Testament 13. Göttingen: Vandenhoeck & Ruprecht, 1991.
        </p>
        <p className={styles.Item}>
          Wilcken, Ulrich. “The Chester Beatty Biblical Papyri.” <i>APF</i> 11 (1935): 112–114.
        </p>
        <p className={styles.Item}>
          Williams, C.S.C. &quot;P46 and the Textual Tradition of the Epistle to the Romans.&quot;{' '}
          <i>ExpTim</i> 61.4 (1950): 125–126.
        </p>
        <p className={styles.Item}>
          Zuntz, Günther.{' '}
          <AmazonSearchLink>
            <i>Opuscula Selecta: Classica, Hellenistica, Christiana</i>
          </AmazonSearchLink>
          . Manchester: Manchester University Press, 1972.
        </p>
        <p className={styles.Item}>
          ––––– “Réflexions sur l&#39;histoire du texte paulinien.” <i>RB</i> 59, no. 1 (1952):
          5–22.
        </p>
        <p className={styles.Item}>
          –––––{' '}
          <AmazonSearchLink>
            <i>The Text of the Epistles: A Disquisition upon the Corpus Paulinum.</i>
          </AmazonSearchLink>{' '}
          The Schweich Lectures, 1946. London: Oxford University Press, 1953.
        </p>
      </div>
      <div className={styles.Section}>
        <h2 className={styles.H2}>Unknown Authors</h2>
        <p className={styles.Item}>
          “Ancient Biblical Texts Digitized for Posterity.” <i>USA Today</i>, 1 November 2013, 7.
        </p>
        <p className={styles.Item}>
          “Benefactor Of Learning Looks Back At 90.” <i>The Times</i>, 8 Feburary 1965, 7.
        </p>
        <p className={styles.Item}>
          <i>Illustrated London News</i>, 5 Dec 1931, 884.
        </p>
        <p className={styles.Item}>
          “Mitteilungen: Septuaginta-Handschriften aus dem 2. Jahrhundert n. Chr.”{' '}
          <i>Archiv für Orientforschung</i> 7 (1932): 302–303.
        </p>
      </div>
      <div className={styles.Section}>
        <h2 className={styles.H2}>Online Anonymous Resources</h2>
        <p className={styles.Item}>
          Chester Beatty Library Biblical Papyri Collection (
          <a
            href="https://viewer.cbl.ie/viewer/search/-/-/1/RANDOM/DC%3Abiblicalpapyricollection/"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          University of Michigan Library Digital Collection (
          <a
            href="https://quod.lib.umich.edu/a/apis?type=boolean;view=reslist;rgn1=apis_inv;select1=phrase;q1=P.Mich.inv.+6238"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          New Testament Virtual Manuscript Room by the Institut für neutestamentliche Textforschung.
          (
          <a
            href="http://ntvmr.uni-muenster.de/manuscript-workspace"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          Digital Manuscript Collection by the Center for the Study of New Testament Manuscripts. (
          <a
            href="https://manuscripts.csntm.org/"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            link
          </a>
          )
        </p>
        <p className={styles.Item}>
          The Center for New Testament Textual Studies NT Critical Apparatus. (
          <a
            href="https://www.accordancebible.com/product/cntts-nt-critical-apparatus-3/"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            Accordance
          </a>{' '}
          |{' '}
          <a
            href="https://www.logos.com/product/32501/center-for-new-testament-textual-studies-new-testament-critical-apparatus?srsltid=AfmBOoqmm0IJETF8Zjl5bmdOGXAiND7B93k4UqCtTmKY7FyZbsc3JTxu"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            Logos
          </a>{' '}
          |{' '}
          <a
            href="https://faithlife.com/store/product/215259"
            target="_blank"
            rel="noreferrer"
            className={styles.Link}
          >
            Faithlife
          </a>
          )
        </p>
      </div>
    </div>
  </div>
);
