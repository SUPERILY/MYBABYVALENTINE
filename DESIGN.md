# Design System: Valentine's App for Karima

## 1. Visual Theme & Atmosphere
Romantic, elegant, and intimate. The design evokes warmth and tenderness through soft gradients, gentle curves, and a sophisticated color palette. The overall feel is modern yet timeless, with generous whitespace that creates breathing room and emphasizes the emotional content. The aesthetic balances playfulness with sophistication—perfect for a heartfelt gift.

## 2. Color Palette & Roles

* **Deep Burgundy** (#8B1538) — Primary accent for headers, important CTAs, and romantic highlights
* **Soft Rose** (#E8B4B8) — Secondary accent for cards, subtle backgrounds, and gentle emphasis
* **Warm Cream** (#FAF5F0) — Page background, creating a soft, inviting canvas
* **Rich Charcoal** (#2D2D2D) — Primary text for readability and elegance
* **Gentle Gray** (#6B7280) — Secondary text, timestamps, and subtle information
* **Pure White** (#FFFFFF) — Card surfaces and content areas for maximum contrast
* **Blush Pink** (#FFE5E9) — Hover states and delicate accents
* **Gold Shimmer** (#D4AF37) — Special moments, anniversaries, and celebratory elements

## 3. Typography Rules

* **Font Family:** "Playfair Display" for romantic headings, "Inter" for clean, readable body text
* **Headings:** Bold weight (700), generous letter-spacing for elegance
* **Body Text:** Regular weight (400), comfortable line-height (1.6) for easy reading
* **Special Moments:** Italic style for love notes and personal messages
* **Hierarchy:** Clear distinction between page titles (3xl), section headers (2xl), and content (base)

## 4. Component Stylings

* **Buttons:** 
  - Primary: Deep Burgundy background, white text, generously rounded (12px), subtle hover lift
  - Secondary: Soft Rose background, Rich Charcoal text, same roundness
  - Ghost: Transparent with Deep Burgundy border for tertiary actions

* **Cards/Containers:** 
  - Gently rounded corners (16px) for a soft, approachable feel
  - Pure White background with whisper-soft shadows for subtle elevation
  - Soft Rose border (1px) on special memory cards

* **Inputs/Forms:** 
  - Warm Cream background with Gentle Gray borders
  - Rounded (8px) for consistency
  - Deep Burgundy focus ring for clear interaction feedback

* **Timeline Elements:**
  - Vertical line in Soft Rose connecting moments
  - Circular nodes in Deep Burgundy for key dates
  - Cards expand on hover with gentle animation

* **Photo Galleries:**
  - Grid layout with consistent spacing
  - Rounded corners (12px) matching button style
  - Subtle shadow on hover for depth

## 5. Layout Principles

* **Whitespace:** Generous padding (24-32px) around major sections, creating calm and focus
* **Grid System:** Centered content with max-width of 1200px for comfortable reading
* **Margins:** Consistent 16px spacing between cards, 48px between major sections
* **Alignment:** Center-aligned headers and CTAs, left-aligned body content for readability
* **Responsive:** Mobile-first approach with stacked layouts that expand to grid on larger screens
* **Animations:** Subtle fade-ins and gentle hover effects (200ms transitions) for polish without distraction

## 6. Design System Notes for Stitch Generation

When generating new screens for this Valentine's app, always include:

**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first (responsive down to mobile)
- Theme: Light, romantic, elegant with soft gradients
- Background: Warm Cream (#FAF5F0) for the main page
- Primary Accent: Deep Burgundy (#8B1538) for buttons, headers, and key elements
- Secondary Accent: Soft Rose (#E8B4B8) for cards and gentle highlights
- Text Primary: Rich Charcoal (#2D2D2D) for main content
- Text Secondary: Gentle Gray (#6B7280) for timestamps and metadata
- Card Background: Pure White (#FFFFFF) with whisper-soft shadows
- Buttons: Generously rounded (12px), Deep Burgundy primary, Soft Rose secondary
- Cards: Gently rounded (16px), subtle elevation shadows
- Typography: "Playfair Display" for headings, "Inter" for body
- Spacing: Generous whitespace (24-32px sections, 16px between cards)
- Special Elements: Gold Shimmer (#D4AF37) for anniversaries and milestones
