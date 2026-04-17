/**
 * Centralized Image Configuration
 * 
 * Update images here to change them across the entire site.
 * Organize by section for easy management.
 */

const images = {
  // ==========================================
  // BRAND
  // ==========================================
  brand: {
    logo: 'https://www.figma.com/api/mcp/asset/872a1020-3dc5-4285-95c7-06014a30984c',
    logoAlt: 'VSS Car Care'
  },

  // ==========================================
  // HERO SECTION
  // ==========================================
  hero: {
    background: 'https://www.figma.com/api/mcp/asset/8e0bb759-d553-4018-9380-22f6ffecf49d',
    badgeIcon: 'https://www.figma.com/api/mcp/asset/37e6e42e-9f72-44bb-a769-fcba80e55e80',
    whatsappIcon: 'https://www.figma.com/api/mcp/asset/2625a6e8-6f94-47ed-abc4-24661c4ff97d'
  },

  // ==========================================
  // SERVICES SECTION
  // ==========================================
  services: {
    checkIcon: 'https://www.figma.com/api/mcp/asset/29fbf5a0-1ec4-4439-a969-110ed581a2f5',
    cards: {
      insuranceClaim: 'https://www.figma.com/api/mcp/asset/9e313018-6ffd-418d-8aca-508034872cc8',
      carPainting: 'https://www.figma.com/api/mcp/asset/60a96ba3-2ccd-4e17-80a1-5c41a54c3553',
      dentingTinkering: 'https://www.figma.com/api/mcp/asset/60a96ba3-2ccd-4e17-80a1-5c41a54c3553',
      pickupDelivery: 'https://www.figma.com/api/mcp/asset/9e313018-6ffd-418d-8aca-508034872cc8'
    }
  },

  // ==========================================
  // HOW IT WORKS SECTION
  // ==========================================
  howItWorks: {
    icons: {
      inspection: 'https://www.figma.com/api/mcp/asset/cd660ae1-e90a-435f-83ce-1a57208ddf9e',
      repair: 'https://www.figma.com/api/mcp/asset/e78e45d4-1da1-4359-9f5f-ee1c0e89914f'
    }
  },

  // ==========================================
  // GALLERY SECTION - Before/After Transformations
  // ==========================================
  gallery: {
    // Each transformation has a before and after image
    transformations: [
      {
        id: 1,
        title: 'Dent Repair - Honda City',
        before: 'https://images.unsplash.com/photo-1600705722908-bab1e61c6037?w=600&q=80',
        after: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80'
      },
      {
        id: 2,
        title: 'Full Body Paint - Maruti Swift',
        before: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=80',
        after: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80'
      },
      {
        id: 3,
        title: 'Accident Repair - Hyundai i20',
        before: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80',
        after: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80'
      },
      {
        id: 4,
        title: 'Bumper Restoration - Toyota Innova',
        before: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80',
        after: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80'
      }
    ]
  },

  // ==========================================
  // WHY TRUST SECTION
  // ==========================================
  whyTrust: {
    workshopImage: 'https://www.figma.com/api/mcp/asset/ee9bd686-f327-447a-b2ae-ced394b5c9f4',
    icons: {
      oneStopSolution: 'https://www.figma.com/api/mcp/asset/e09856b1-6cda-454f-985b-b39f832b5d15',
      experiencedNetwork: 'https://www.figma.com/api/mcp/asset/06ed7870-c0d9-4f2c-ba40-61df4c1a44aa',
      dedicatedSupport: 'https://www.figma.com/api/mcp/asset/6ece75ab-50a2-43f0-bd3f-acbdb1bc5559',
      transparentPricing: 'https://www.figma.com/api/mcp/asset/b69fab63-2a81-4cb1-a724-7f193e65638e',
      onTimeDelivery: 'https://www.figma.com/api/mcp/asset/3a02e469-0c49-404d-9081-9e8b79b8e009'
    }
  }
}

export default images
