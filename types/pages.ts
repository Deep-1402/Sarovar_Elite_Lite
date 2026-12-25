export interface SectionLabelData {
  index: string;
  label: string;
}

export interface ShowcaseBay {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface PageMetaSeo {
  title: string;
  description: string;
}

export interface AboutValueItem {
  icon: 'heart' | 'star' | 'sparkles' | 'shield' | 'leaf' | 'building';
  title: string;
  description: string;
}

export interface HeritageMilestone {
  year: string;
  title: string;
  description: string;
}

export interface LegalSection {
  heading: string;
  body: string;
}

export interface PagesContent {
  seo: {
    siteTitleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    home: PageMetaSeo;
    about: PageMetaSeo;
    rooms: PageMetaSeo;
    halls: PageMetaSeo;
    dining: PageMetaSeo;
    gallery: PageMetaSeo;
    testimonials: PageMetaSeo;
    contact: PageMetaSeo;
    privacy: PageMetaSeo;
    terms: PageMetaSeo;
  };
  home: {
    hero: {
      sectionLabel: SectionLabelData;
      headlineLines: string[];
      accentLine: string;
      subtitle: string;
      primaryImage: string;
      primaryImageAlt: string;
      secondaryImage: string;
      secondaryImageAlt: string;
      primaryCtaText: string;
      primaryCtaMessage: string;
      secondaryCtaText: string;
      secondaryCtaHref: string;
      metrics: { value: string; label: string }[];
    };
    heritage: {
      sectionLabel: SectionLabelData;
      heading: string;
      paragraphs: string[];
      image: string;
      imageAlt: string;
      badgeYear: string;
      badgeCaption: string;
      linkText: string;
      linkUrl: string;
    };
    showcase: {
      sectionLabel: SectionLabelData;
      heading: string;
      subtitle: string;
      exploreLabel: string;
      bays: ShowcaseBay[];
    };
    rooms: {
      sectionLabel: SectionLabelData;
      heading: string;
      subtitle: string;
      linkText: string;
      viewDetailsText: string;
      bookText: string;
    };
    halls: {
      sectionLabel: SectionLabelData;
      heading: string;
      subtitle: string;
      linkText: string;
      enquireText: string;
      capacityPrefix: string;
    };
    dining: {
      sectionLabel: SectionLabelData;
      heading: string;
      description: string;
      linkText: string;
      dishBadgeText: string;
    };
    gallery: {
      sectionLabel: SectionLabelData;
      heading: string;
      subtitle: string;
      linkText: string;
    };
    testimonials: {
      sectionLabel: SectionLabelData;
      heading: string;
      subtitle: string;
      badgeText: string;
      linkText: string;
      googlePlaceholderTag: string;
    };
    location: {
      sectionLabel: SectionLabelData;
      heading: string;
      whatsappButtonText: string;
      whatsappMessage: string;
      viewMapText: string;
      directionsText: string;
      mapLoadingText: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    storyEyebrow: string;
    storyHeading: string;
    storyParagraphs: string[];
    storyImage: string;
    storyImageAlt: string;
    valuesEyebrow: string;
    valuesHeading: string;
    values: AboutValueItem[];
    spacesEyebrow: string;
    spacesHeading: string;
    spacesParagraphs: string[];
    spacesImage: string;
    spacesImageAlt: string;
    timelineEyebrow: string;
    timelineHeading: string;
    milestones: HeritageMilestone[];
    ctaHeading: string;
    ctaDescription: string;
    ctaWhatsappText: string;
    ctaWhatsappMessage: string;
    ctaBrowseText: string;
    ctaBrowseHref: string;
  };
  roomsPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterAllLabel: string;
    viewDetailsText: string;
    bookText: string;
    modalBookText: string;
    amenitiesHeading: string;
    checkInOutLabel: string;
  };
  hallsPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    seatingHeading: string;
    amenitiesHeading: string;
    idealForHeading: string;
    enquireButtonText: string;
    cateringHeading: string;
    viewDetailsText: string;
  };
  diningPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    spotlightHeading: string;
    searchPlaceholder: string;
    allSubcategoriesLabel: string;
    emptySearchTitle: string;
    emptySearchResetText: string;
    dishCountLabel: string;
    orderWhatsappText: string;
    orderWhatsappTemplate: string;
  };
  galleryPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    emptyText: string;
    lightboxHint: string;
  };
  testimonialsPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ratingSuffix: string;
    awaitingReviewsTitle: string;
    awaitingReviewsBody: string;
    leaveReviewText: string;
    whatsappFeedbackText: string;
    whatsappFeedbackMessage: string;
    pillarsHeading: string;
    sortHighestLabel: string;
    sortNewestLabel: string;
    sampleNoticeLabel: string;
    attributionText: string;
  };
  contactPage: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    parkingLabel: string;
    whatsappButtonText: string;
    whatsappMessage: string;
    formHeading: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formEmailPlaceholder: string;
    formPhoneLabel: string;
    formPhonePlaceholder: string;
    formTopicLabel: string;
    formTopics: string[];
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmitText: string;
    formUnavailableText: string;
    formSuccessTitle: string;
    formSuccessBody: string;
    formSuccessReset: string;
    formValidation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
    };
    mapHeading: string;
    directionsText: string;
  };
  legal: {
    privacyTitle: string;
    privacyUpdated: string;
    privacySections: LegalSection[];
    termsTitle: string;
    termsUpdated: string;
    termsSections: LegalSection[];
  };
  notFound: {
    code: string;
    heading: string;
    description: string;
    homeButtonText: string;
  };
  ui: {
    cursorDragLabel: string;
    cursorViewLabel: string;
    whatsappPickerDefaultTitle: string;
    whatsappPickerSubtitle: string;
    whatsappPriorityBadge: string;
    whatsappMessagePrefix: string;
  };
}
