import { useEffect, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent, TouchEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../../data/home'

const slideDuration = 6000

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isTouching, setIsTouching] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const prefersReducedMotion = useReducedMotion() ?? false
  const isPaused =
    prefersReducedMotion || isHovered || isFocused || isTouching
  const activeSlide = heroSlides[activeIndex]

  useEffect(() => {
    if (isPaused) return undefined

    const timer = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % heroSlides.length)
    }, slideDuration)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused])

  const goToSlide = (index: number) => {
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goToSlide(activeIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goToSlide(activeIndex + 1)
    }
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setIsFocused(false)
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
    setIsTouching(true)
  }

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current
    const endX = event.changedTouches[0]?.clientX
    touchStartX.current = null
    setIsTouching(false)

    if (startX === null || endX === undefined) return

    const distance = endX - startX
    if (Math.abs(distance) < 48) return
    goToSlide(activeIndex + (distance < 0 ? 1 : -1))
  }

  return (
    <section
      aria-labelledby="home-heading"
      className={`hero-slider${isPaused ? ' hero-slider--paused' : ''}`}
      id="anasayfa"
      onBlur={handleBlur}
      onFocus={() => setIsFocused(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchCancel={() => {
        touchStartX.current = null
        setIsTouching(false)
      }}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
    >
      <div className="hero-slider__media">
        <AnimatePresence initial={false}>
          <motion.img
            alt={activeSlide.imageAlt}
            className="hero-slider__image"
            decoding="async"
            draggable={false}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            initial={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : 1.04,
            }}
            key={activeSlide.id}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            src={activeSlide.image}
            style={{ objectPosition: activeSlide.imagePosition ?? 'center' }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: prefersReducedMotion ? 0 : 0.65 },
              scale: { duration: prefersReducedMotion ? 0 : slideDuration / 1000 },
            }}
          />
        </AnimatePresence>
      </div>

      <div className="hero-slider__content">
        <motion.div
          animate="visible"
          className="hero-slider__copy"
          initial="hidden"
          key={activeSlide.id}
          variants={{
            hidden: { opacity: 1 },
            visible: {
              opacity: 1,
              transition: {
                delayChildren: prefersReducedMotion ? 0 : 0.08,
                staggerChildren: prefersReducedMotion ? 0 : 0.1,
              },
            },
          }}
        >
          <motion.p
            className="hero-slider__eyebrow"
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: prefersReducedMotion ? 0 : 0.42 },
              },
            }}
          >
            {activeSlide.eyebrow}
          </motion.p>
          <motion.h1
            id="home-heading"
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: prefersReducedMotion ? 0 : 0.42 },
              },
            }}
          >
            {activeSlide.title}
          </motion.h1>
          <motion.p
            className="hero-slider__description"
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: prefersReducedMotion ? 0 : 0.42 },
              },
            }}
          >
            {activeSlide.description}
          </motion.p>
          <motion.div
            className="hero-slider__actions"
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: prefersReducedMotion ? 0 : 0.42 },
              },
            }}
          >
            <Link
              className="button button--primary hero-slider__primary"
              to={activeSlide.primaryAction.href}
            >
              {activeSlide.primaryAction.label}
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              className="hero-slider__secondary"
              to={activeSlide.secondaryAction.href}
            >
              {activeSlide.secondaryAction.label}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div aria-label="Slayt kontrolleri" className="hero-slider__controls" role="group">
        <div aria-label="Görsel seçimi" className="hero-slider__progress" role="group">
          {heroSlides.map((slide, index) => {
            const isActive = index === activeIndex

            return (
              <button
                aria-current={isActive ? 'true' : undefined}
                aria-label={`${index + 1}. görsel: ${slide.title}`}
                className="hero-slider__progress-button"
                key={slide.id}
                onClick={() => goToSlide(index)}
                type="button"
              >
                <span aria-hidden="true" className="hero-slider__progress-track">
                  <span
                    className="hero-slider__progress-fill"
                    key={isActive ? slide.id : 'idle'}
                  />
                </span>
              </button>
            )
          })}
        </div>
        <div className="hero-slider__arrows">
          <button
            aria-label="Önceki görsel"
            className="hero-slider__arrow"
            onClick={() => goToSlide(activeIndex - 1)}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button
            aria-label="Sonraki görsel"
            className="hero-slider__arrow"
            onClick={() => goToSlide(activeIndex + 1)}
            type="button"
          >
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
