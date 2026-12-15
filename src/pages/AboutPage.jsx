import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <p className="pill">For parents &amp; little artists</p>
          <h1 className="about-title">How to Use My Little Coloring World</h1>
          <p className="about-lead">Everything you need to know to start colouring, saving, and printing your masterpieces.</p>
        </div>
      </div>

      <div className="container about-layout">
        <section className="about-section">
          <h2>Getting Started</h2>
          <div className="steps-grid">
            <div className="step-card"><div className="step-num">1</div><h3>Pick a Picture</h3><p>Go to <strong>All Pages</strong> and choose a colouring page you love. You can browse by category or search by name.</p></div>
            <div className="step-card"><div className="step-num">2</div><h3>Choose Your Tool</h3><p>Use the <strong>Fill</strong> tool to tap and fill areas with colour, or the <strong>Brush</strong> tool to draw freely.</p></div>
            <div className="step-card"><div className="step-num">3</div><h3>Pick a Colour</h3><p>Select a colour from the palette, or use the colour picker to make your own special colour.</p></div>
            <div className="step-card"><div className="step-num">4</div><h3>Save or Print</h3><p>Save your artwork to come back later, download it as a picture, or print it out.</p></div>
          </div>
        </section>

        <section className="about-section">
          <h2>Using the Colouring Studio</h2>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-icon">🪣</div>
              <h3>Tap-to-Fill</h3>
              <p>Select the <strong>Fill</strong> tool, pick a colour, then tap any enclosed area on the picture. The colour will stay neatly inside the lines.</p>
            </div>
            <div className="how-card">
              <div className="how-icon">🖌️</div>
              <h3>Draw with the Brush</h3>
              <p>Select the <strong>Brush</strong> tool to draw freely. You can change the brush size using the size slider. Works with a mouse, finger, or stylus.</p>
            </div>
            <div className="how-card">
              <div className="how-icon">🧽</div>
              <h3>Erase Mistakes</h3>
              <p>Select the <strong>Eraser</strong> to rub out brush strokes. The eraser only removes your drawing, not the picture outlines.</p>
            </div>
            <div className="how-card">
              <div className="how-icon">↩️</div>
              <h3>Undo &amp; Redo</h3>
              <p>Made a mistake? Tap <strong>Undo</strong> to go back. Changed your mind? Tap <strong>Redo</strong> to bring it back.</p>
            </div>
            <div className="how-card">
              <div className="how-icon">🖼️</div>
              <h3>Reference Picture</h3>
              <p>Each page has a small coloured example to inspire you. You can show or hide it anytime — and you never have to follow it. Your colours, your way!</p>
            </div>
            <div className="how-card">
              <div className="how-icon">💾</div>
              <h3>Save Your Artwork</h3>
              <p>Tap <strong>Save</strong> to keep your artwork on this device. When you come back to the same page, your colouring will be waiting for you.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Downloading &amp; Printing</h2>
          <div className="about-split">
            <div className="about-split-card">
              <h3>Download Your Finished Artwork</h3>
              <p>In the Colouring Studio, tap <strong>Download</strong> to save your finished picture as a PNG image. You can share it, print it, or keep it in your own collection.</p>
            </div>
            <div className="about-split-card">
              <h3>Print Colouring Pages</h3>
              <p>Visit the <strong>Printable Book</strong> page to print any page or the whole collection. Pages are formatted for A4 paper with clean, thick outlines perfect for crayons and pencils.</p>
            </div>
          </div>
        </section>

        <section className="about-section about-note">
          <h2>A note for parents</h2>
          <p>My Little Coloring World is designed to be calm, safe, and easy for young children. There are no ads, no accounts, and no external links inside the colouring experience. Artwork is saved locally on your device. For the best experience on tablets, use the tap-to-fill tool with fingers or a stylus.</p>
        </section>
      </div>
    </div>
  );
}
