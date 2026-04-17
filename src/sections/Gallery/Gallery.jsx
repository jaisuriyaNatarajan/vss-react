import { useState, useEffect, useCallback } from 'react'
import useReveal from '@hooks/useReveal'
import { images } from '@config'
import {
  GallerySection,
  GalleryInner,
  GalleryTitle,
  GalleryRow,
  GalleryItem,
  GalleryOverlay,
  GalleryLabel,
  LightboxOverlay,
  LightboxHeader,
  LightboxTitle,
  LightboxCounter,
  LightboxClose,
  LightboxMain,
  LightboxImageWrapper,
  LightboxImageLabel,
  LightboxBadge,
  LightboxNav,
  LightboxThumbnails,
  LightboxThumb,
  ThumbOverlay,
  ViewAllButton
} from './Gallery.styles'

const { transformations } = images.gallery

// Convert transformations to row format for display (2 transformations per row = 4 images per row)
const chunkArray = (arr, size) => {
  const chunks = []
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size))
  }
  return chunks
}

// Flatten all images for lightbox
const allImages = transformations.flatMap(t => [
  { src: t.before, label: 'Before', dark: true, title: t.title },
  { src: t.after, label: 'After', dark: false, title: t.title }
])

const galleryRows = chunkArray(transformations, 2).map(chunk =>
  chunk.flatMap(t => [
    { src: t.before, label: 'Before', dark: true, title: t.title },
    { src: t.after, label: 'After', dark: false, title: t.title }
  ])
)

const Gallery = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Gallery' })
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [animDirection, setAnimDirection] = useState(null)

  const openLightbox = (rowIndex, itemIndex) => {
    const flatIndex = rowIndex * 4 + itemIndex
    setCurrentIndex(flatIndex)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const navigate = useCallback((direction) => {
    if (isAnimating) return
    
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % allImages.length
      : (currentIndex - 1 + allImages.length) % allImages.length
    
    setAnimDirection(direction)
    setIsAnimating(true)
    
    setTimeout(() => {
      setCurrentIndex(newIndex)
      setAnimDirection(null)
      setIsAnimating(false)
    }, 150)
  }, [currentIndex, isAnimating])

  const goToIndex = (index) => {
    if (index === currentIndex || isAnimating) return
    setAnimDirection(index > currentIndex ? 'next' : 'prev')
    setIsAnimating(true)
    
    setTimeout(() => {
      setCurrentIndex(index)
      setAnimDirection(null)
      setIsAnimating(false)
    }, 150)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return
      
      switch (e.key) {
        case 'ArrowLeft':
          navigate('prev')
          break
        case 'ArrowRight':
          navigate('next')
          break
        case 'Escape':
          closeLightbox()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen, navigate])

  const currentImage = allImages[currentIndex]

  return (
    <>
      <GallerySection id="gallery" ref={ref}>
        <GalleryInner>
          <GalleryTitle>Real Transformations</GalleryTitle>

          {galleryRows.map((row, rowIndex) => (
            <GalleryRow key={rowIndex}>
              {row.map((item, index) => (
                <GalleryItem
                  key={`${rowIndex}-${index}`}
                  $visible={isVisible}
                  $delay={(rowIndex * 4 + index) * 100}
                  onClick={() => openLightbox(rowIndex, index)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={item.src} alt={`${item.label}: ${index + 1}`} />
                  {item.dark && <GalleryOverlay />}
                  <GalleryLabel $isAfter={item.label === 'After'}>
                    {item.label}
                  </GalleryLabel>
                </GalleryItem>
              ))}
            </GalleryRow>
          ))}

          <ViewAllButton onClick={() => openLightbox(0, 0)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
            View All Transformations
          </ViewAllButton>
        </GalleryInner>
      </GallerySection>

      {/* Lightbox Modal */}
      <LightboxOverlay $isOpen={lightboxOpen} onClick={closeLightbox}>
        <LightboxHeader onClick={(e) => e.stopPropagation()}>
          <div>
            <LightboxTitle>{currentImage?.title}</LightboxTitle>
            <LightboxCounter>
              {currentIndex + 1} / {allImages.length}
            </LightboxCounter>
          </div>
          <LightboxClose onClick={closeLightbox} aria-label="Close gallery">
            ✕
          </LightboxClose>
        </LightboxHeader>

        <LightboxMain onClick={(e) => e.stopPropagation()}>
          <LightboxNav 
            $direction="prev" 
            onClick={() => navigate('prev')}
            aria-label="Previous image"
          >
            ‹
          </LightboxNav>

          <LightboxImageWrapper $isAnimating={isAnimating} $direction={animDirection}>
            <img 
              src={currentImage?.src} 
              alt={`${currentImage?.title} - ${currentImage?.label}`} 
            />
            <LightboxImageLabel>
              <LightboxBadge $isAfter={currentImage?.label === 'After'}>
                {currentImage?.label}
              </LightboxBadge>
            </LightboxImageLabel>
          </LightboxImageWrapper>

          <LightboxNav 
            $direction="next" 
            onClick={() => navigate('next')}
            aria-label="Next image"
          >
            ›
          </LightboxNav>
        </LightboxMain>

        <LightboxThumbnails onClick={(e) => e.stopPropagation()}>
          {allImages.map((img, index) => (
            <LightboxThumb
              key={index}
              $isActive={index === currentIndex}
              onClick={() => goToIndex(index)}
              aria-label={`View ${img.title} - ${img.label}`}
            >
              <img src={img.src} alt="" />
              <ThumbOverlay $dark={img.dark} />
            </LightboxThumb>
          ))}
        </LightboxThumbnails>
      </LightboxOverlay>
    </>
  )
}

export default Gallery
