import { useState } from 'react'

import Card from './components/Card'
import Alert from './components/Alert'
import Accordion from './components/Accordion'
import IconPreview from './components/IconPreview'

export default function App() {
  const [flippedCard, setFlippedCard] = useState(null)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [bio, setBio] = useState('')

  const [iconStyle, setIconStyle] = useState({ background: '#ffffff', foreground: '#2b1f0f' })

  const card1 = {
    imgUri: "/images/galaxy.webp",
    altText: "galaxy",
    caption: "A galaxy is a collection of stars, gas, and dust held together by gravity.",
    citation: "Microsoft Copilot",
    id: 'galaxy',
  }

  const card2 = {
    imgUri: '/images/asteroid.webp',
    altText: 'asteroid',
    caption: 'An asteroid is a small rocky body that orbits the sun.',
    id: 'asteroid',
  }

  const card3 = {
    imgUri: '/images/black-hole.webp',
    altText: 'black hole',
    caption: 'A black hole, a region of space where gravity is so strong that nothing can escape it.',
    id: 'black-hole',
  }

  const card4 = {
    imgUri: '/images/cloud-nebulae.webp',
    altText: 'cloud nebulae',
    caption: 'A cloud of gas and dust in space.',
    bgColor: '#d8e0ff',
    id: 'cloud-nebulae',
  }

  const card5 = {
    imgUri: '/images/distant-space.webp',
    altText: 'distant space',
    citation: 'Microsoft Copilot',
    bgColor: '#c9f4e2',
    id: 'distant-space',
  }

  const card6 = {
    imgUri: '/images/galaxy-collision.webp',
    altText: 'galaxy collision',
    caption: 'A galaxy collision is a cosmic event that occurs when two or more galaxies come close enough to interact gravitationally.',
    id: 'galaxy-collision',
  }

  const card7 = {
    imgUri: '/images/moon.webp',
    altText: 'moon',
    citation: 'Microsoft Copilot',
    id: 'moon',
  }

  const card8 = {
    imgUri: '/images/pulsar.webp',
    caption: 'A pulsar is a rapidly rotating neutron star that emits beams of electromagnetic radiation.',
    altText: 'pulsar',
    bgColor: '#e3cef2',
    id: 'pulsar',
  }

  const card9 = {
    imgUri: '/images/star-death.webp',
    altText: 'star death',
    caption: 'The death of a star is a natural part of its life cycle.',
    id: 'star-death',
  }

  const card10 = {
    imgUri: '/images/sun.webp',
    altText: 'sun',
    caption: 'The sun is a star at the center of our solar system.',
    id: 'sun',
  }

  return (
    <main>
      <Alert message="Welcome to the space gallery!" />

      <h2><abbr title="Frequently Asked Questions">FAQ</abbr></h2>
      <Accordion />

      <h2>Gallery</h2>
      <div className="gallery">
        <Card
          imgUri={card1.imgUri}
          altText={card1.altText}
          caption={card1.caption}
          citation={card1.citation}
          isFlipped={flippedCard === card1.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card1.id : null)}
        />

        <Card
          imgUri={card2.imgUri}
          altText={card2.altText}
          caption={card2.caption}
          isFlipped={flippedCard === card2.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card2.id : null)}
        />

        <Card
          imgUri={card3.imgUri}
          altText={card3.altText}
          caption={card3.caption}
          isFlipped={flippedCard === card3.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card3.id : null)}
        />

        <Card
          imgUri={card4.imgUri}
          altText={card4.altText}
          caption={card4.caption}
          bgColor={card4.bgColor}
          isFlipped={flippedCard === card4.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card4.id : null)}
        />

        <Card
          imgUri={card5.imgUri}
          altText={card5.altText}
          citation={card5.citation}
          bgColor={card5.bgColor}
          isFlipped={flippedCard === card5.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card5.id : null)}
        />

        <Card
          imgUri={card6.imgUri}
          altText={card6.altText}
          caption={card6.caption}
          isFlipped={flippedCard === card6.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card6.id : null)}
        />

        <Card
          imgUri={card7.imgUri}
          altText={card7.altText}
          citation={card7.citation}
          isFlipped={flippedCard === card7.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card7.id : null)}
        />

        <Card
          imgUri={card8.imgUri}
          caption={card8.caption}
          altText={card8.altText}
          bgColor={card8.bgColor}
          isFlipped={flippedCard === card8.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card8.id : null)}
        />

        <Card
          imgUri={card9.imgUri}
          altText={card9.altText}
          caption={card9.caption}
          isFlipped={flippedCard === card9.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card9.id : null)}
        />

        <Card
          imgUri={card10.imgUri}
          altText={card10.altText}
          caption={card10.caption}
          isFlipped={flippedCard === card10.id}
          onFlip={(showBack) => setFlippedCard(showBack ? card10.id : null)}
        />
      </div>

      <h2>Icon Editor</h2>
      <section className="icon-editor" aria-label="Icon editor">
        <div className="icon-editor-controls">
          <label htmlFor="icon-background">Background</label>
          <input
            id="icon-background"
            type="color"
            value={iconStyle.background}
            onChange={(event) => setIconStyle((style) => ({ ...style, background: event.target.value }))}
          />

          <label htmlFor="icon-foreground">Foreground</label>
          <input
            id="icon-foreground"
            type="color"
            value={iconStyle.foreground}
            onChange={(event) => setIconStyle((style) => ({ ...style, foreground: event.target.value }))}
          />
        </div>

        <IconPreview
          backgroundColor={iconStyle.background}
          foregroundColor={iconStyle.foreground}
        />
      </section>

      <h2>Controlled Inputs</h2>

      <label>
        <input type="checkbox"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
        />
        Accept terms and conditions
      </label>

      <label htmlFor="bio">Bio</label>
      <textarea
        id="bio"
        placeholder="Tell us about yourself..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />

      <h2>Debug Info</h2>
      <p>{new Date().toLocaleString()}</p>
    </main>
  )
}
