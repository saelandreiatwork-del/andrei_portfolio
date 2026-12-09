/* =========================================================
   PORTFOLIO CONTENT — edit this file to add or change work.
   - CATEGORIES: the disciplines shown as tabs on work.html
   - PROJECTS: one entry per client/project; each opens at project.html?id=<id>
     · featured: 1–5 puts it on the homepage (in that order)
     · sections[].layout: grid2 | grid3 | grid4 | wide | masonry
     · items: images use img/w/h; videos add video + dur (img is the poster)
   ========================================================= */
window.CATEGORIES = [
  {
    "id": "graphics",
    "name": "Graphic Design",
    "short": "Graphics",
    "desc": "Posters, social visuals and a complete brand identity system, for retail, food and church clients and my own studio.",
    "tools": "Photoshop · Illustrator · Figma"
  },
  {
    "id": "photography",
    "name": "Photography",
    "short": "Photography",
    "desc": "Brand portraits, product campaigns, e-commerce sets, lifestyle sessions and street stories.",
    "tools": "Lightroom · Photoshop"
  },
  {
    "id": "motion",
    "name": "Motion Graphics",
    "short": "Motion",
    "desc": "Animated promos, product reels, ranking videos and event teasers for social.",
    "tools": "After Effects · Premiere Pro"
  },
  {
    "id": "video",
    "name": "Video Editing",
    "short": "Video",
    "desc": "E-commerce short-form, event highlights and brand films, cut for TikTok, Reels and paid social.",
    "tools": "Premiere Pro · CapCut · After Effects"
  },
  {
    "id": "personal",
    "name": "Personal Projects",
    "short": "Personal",
    "desc": "Short films, vlogs and cinematic experiments made for my own channels.",
    "tools": "Premiere Pro · After Effects · CapCut"
  }
];

window.PROJECTS = [
  {
    "id": "visual-perspectives-brand",
    "cat": "graphics",
    "featured": 2,
    "title": "Visual Perspectives Brand Identity",
    "client": "Visual Perspectives (my studio)",
    "kind": "Brand identity system",
    "role": "Founder · Brand Designer",
    "format": "Brand book · Logo system · Facebook kit · Video graphics",
    "desc": "The identity for my own photography and videography studio in Polangui, Albay. A viewfinder logo with lines of perspective, an earthy cream, olive, charcoal and sage palette, and Archivo type, documented in a 12-page brand book and rolled out across a full Facebook kit, post templates and video graphics.",
    "cover": "media/vp/vp-guide-01.jpg",
    "sections": [
      {
        "label": "Brand guidelines",
        "note": "12-page brand book",
        "layout": "wide",
        "items": [
          {
            "title": "Cover",
            "sub": "Brand guidelines · 01",
            "img": "media/vp/vp-guide-01.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 1: Cover"
          },
          {
            "title": "About the brand",
            "sub": "Brand guidelines · 02",
            "img": "media/vp/vp-guide-02.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 2: About the brand"
          },
          {
            "title": "The idea behind the logo",
            "sub": "Brand guidelines · 03",
            "img": "media/vp/vp-guide-03.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 3: The idea behind the logo"
          },
          {
            "title": "Logo versions",
            "sub": "Brand guidelines · 04",
            "img": "media/vp/vp-guide-04.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 4: Logo versions"
          },
          {
            "title": "Clear space & minimum size",
            "sub": "Brand guidelines · 05",
            "img": "media/vp/vp-guide-05.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 5: Clear space & minimum size"
          },
          {
            "title": "Colour",
            "sub": "Brand guidelines · 06",
            "img": "media/vp/vp-guide-06.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 6: Colour"
          },
          {
            "title": "Typography",
            "sub": "Brand guidelines · 07",
            "img": "media/vp/vp-guide-07.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 7: Typography"
          },
          {
            "title": "Do's and don'ts",
            "sub": "Brand guidelines · 08",
            "img": "media/vp/vp-guide-08.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 8: Do's and don'ts"
          },
          {
            "title": "Business cards",
            "sub": "Brand guidelines · 09",
            "img": "media/vp/vp-guide-09.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 9: Business cards"
          },
          {
            "title": "Facebook page",
            "sub": "Brand guidelines · 10",
            "img": "media/vp/vp-guide-10.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 10: Facebook page"
          },
          {
            "title": "Watermark, end card & crew shirt",
            "sub": "Brand guidelines · 11",
            "img": "media/vp/vp-guide-11.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 11: Watermark, end card & crew shirt"
          },
          {
            "title": "Back cover",
            "sub": "Brand guidelines · 12",
            "img": "media/vp/vp-guide-12.jpg",
            "w": 1600,
            "h": 1130,
            "alt": "Visual Perspectives brand guidelines, page 12: Back cover"
          }
        ]
      },
      {
        "label": "Logo system",
        "note": "Icon tiles and profile picture",
        "layout": "grid4",
        "items": [
          {
            "title": "Stacked logo",
            "sub": "Logo · Cream",
            "img": "media/vp/vp-icon-cream.jpg",
            "w": 1024,
            "h": 1024,
            "alt": "Stacked logo, Visual Perspectives"
          },
          {
            "title": "Icon",
            "sub": "Logo · Olive",
            "img": "media/vp/vp-icon-olive.jpg",
            "w": 1024,
            "h": 1024,
            "alt": "Icon, Visual Perspectives"
          },
          {
            "title": "Icon, reversed",
            "sub": "Logo · Charcoal",
            "img": "media/vp/vp-icon-charcoal.jpg",
            "w": 1024,
            "h": 1024,
            "alt": "Icon, reversed, Visual Perspectives"
          },
          {
            "title": "Profile picture",
            "sub": "Facebook · 720 × 720",
            "img": "media/vp/vp-profile.jpg",
            "w": 720,
            "h": 720,
            "alt": "Profile picture, Visual Perspectives"
          }
        ]
      },
      {
        "label": "Facebook cover photos",
        "note": "1640 × 624",
        "layout": "grid2",
        "items": [
          {
            "title": "Editorial cover",
            "sub": "Cover photo · Cream",
            "img": "media/vp/vp-cover-cream.jpg",
            "w": 1640,
            "h": 624,
            "alt": "Editorial cover, Visual Perspectives"
          },
          {
            "title": "Editorial cover",
            "sub": "Cover photo · Charcoal",
            "img": "media/vp/vp-cover-charcoal.jpg",
            "w": 1640,
            "h": 624,
            "alt": "Editorial cover, Visual Perspectives"
          },
          {
            "title": "Group cover",
            "sub": "Cover photo · Photo-led",
            "img": "media/vp/vp-cover-group.jpg",
            "w": 1640,
            "h": 624,
            "alt": "Group cover, Visual Perspectives"
          },
          {
            "title": "Mosaic cover",
            "sub": "Cover photo · Portfolio mosaic",
            "img": "media/vp/vp-cover-mosaic.jpg",
            "w": 1640,
            "h": 624,
            "alt": "Mosaic cover, Visual Perspectives"
          }
        ]
      },
      {
        "label": "Post & story templates",
        "note": "Feed 4:5 · Story 9:16",
        "layout": "grid3",
        "items": [
          {
            "title": "Family post",
            "sub": "Post template · 1080 × 1350",
            "img": "media/vp/vp-post-family.jpg",
            "w": 1080,
            "h": 1350,
            "alt": "Family post, Visual Perspectives"
          },
          {
            "title": "Portrait post",
            "sub": "Post template · 1080 × 1350",
            "img": "media/vp/vp-post-portrait.jpg",
            "w": 1080,
            "h": 1350,
            "alt": "Portrait post, Visual Perspectives"
          },
          {
            "title": "Now booking",
            "sub": "Story template · 1080 × 1920",
            "img": "media/vp/vp-story-booking.jpg",
            "w": 1080,
            "h": 1920,
            "alt": "Now booking, Visual Perspectives"
          }
        ]
      },
      {
        "label": "Video graphics",
        "note": "Promo, end card",
        "layout": "grid2",
        "items": [
          {
            "title": "Studio promo",
            "sub": "Video · 16:9",
            "img": "media/vp/vp-promo.jpg?v=2",
            "w": 1280,
            "h": 720,
            "alt": "Visual Perspectives promo video",
            "video": "media/vp/vp-promo.mp4",
            "dur": "0:21"
          },
          {
            "title": "End card",
            "sub": "Video · 16:9",
            "img": "media/vp/vp-end-card.jpg",
            "w": 1600,
            "h": 900,
            "alt": "End card, Visual Perspectives"
          }
        ]
      }
    ]
  },
  {
    "id": "fantasyworld",
    "cat": "graphics",
    "title": "FantasyWorld",
    "client": "FantasyWorld",
    "kind": "Launch & event posters",
    "role": "Graphic Designer",
    "format": "Print & social posters",
    "desc": "Key visuals for FantasyWorld's opening and seasonal events: bold, colourful posters built to pull families in from the mall floor and the feed.",
    "cover": "media/img/gr-fw-nowopen.webp",
    "sections": [
      {
        "label": "Posters",
        "layout": "grid3",
        "items": [
          {
            "title": "Now Open",
            "sub": "FantasyWorld · Launch poster",
            "img": "media/img/gr-fw-nowopen.webp",
            "w": 1200,
            "h": 1600,
            "alt": "FantasyWorld Now Open poster"
          },
          {
            "title": "Grand Launching",
            "sub": "FantasyWorld · Event poster",
            "img": "media/img/gr-fw-launch.webp",
            "w": 1131,
            "h": 1600,
            "alt": "FantasyWorld grand launching poster"
          },
          {
            "title": "Halloween Show",
            "sub": "FantasyWorld · Event poster",
            "img": "media/img/gr-fw-halloween.webp",
            "w": 1135,
            "h": 1600,
            "alt": "FantasyWorld Halloween show poster"
          }
        ]
      }
    ]
  },
  {
    "id": "cotti-coffee",
    "cat": "graphics",
    "title": "Cotti Coffee",
    "client": "Cotti Coffee",
    "kind": "Store opening & in-store promos",
    "role": "Graphic Designer",
    "format": "Mall posters · In-store board",
    "desc": "Opening and promo materials for Cotti Coffee branches at SM Center Sangandaan and SM City Fairview, plus an in-store rewards board.",
    "cover": "media/img/gr-cotti-softopening.webp",
    "sections": [
      {
        "label": "Store promos",
        "layout": "grid3",
        "items": [
          {
            "title": "Soft Opening",
            "sub": "Cotti Coffee · SM Center Sangandaan",
            "img": "media/img/gr-cotti-softopening.webp",
            "w": 1600,
            "h": 1600,
            "alt": "Cotti Coffee soft opening poster"
          },
          {
            "title": "Online Exclusive",
            "sub": "Cotti Coffee · SM City Fairview",
            "img": "media/img/gr-cotti-online.webp",
            "w": 1257,
            "h": 1600,
            "alt": "Cotti Coffee online exclusive poster"
          },
          {
            "title": "Rewards Board",
            "sub": "Cotti Coffee · In-store board",
            "img": "media/img/gr-cotti-board.webp",
            "w": 1600,
            "h": 1173,
            "alt": "Cotti Coffee rewards board"
          }
        ]
      }
    ]
  },
  {
    "id": "polysleep",
    "cat": "graphics",
    "title": "Polysleep",
    "client": "Polysleep",
    "kind": "Product & sale ads",
    "role": "Graphic Designer · Motion Designer",
    "format": "Social posts · Promo motion",
    "desc": "Sale and product ads for Polysleep's couch and mattress topper line, with an animated version of the Halloween Polycouch promo.",
    "cover": "media/img/gr-polysleep-couch.webp",
    "sections": [
      {
        "label": "Static ads",
        "layout": "grid2",
        "items": [
          {
            "title": "Polycouch 30% Off",
            "sub": "Polysleep · Halloween promo",
            "img": "media/img/gr-polysleep-couch.webp",
            "w": 1080,
            "h": 1514,
            "alt": "Polysleep Polycouch sale poster"
          },
          {
            "title": "Antimicrobial Topper",
            "sub": "Polysleep · Product ad",
            "img": "media/img/gr-polysleep-topper.webp",
            "w": 1080,
            "h": 1080,
            "alt": "Polysleep topper product ad"
          }
        ]
      },
      {
        "label": "Promo motion",
        "layout": "grid3",
        "items": [
          {
            "title": "Polycouch 30% Off",
            "sub": "Polysleep · Promo motion",
            "img": "media/video/mg-polysleep-polycouch.jpg",
            "w": 570,
            "h": 800,
            "alt": "Polysleep Polycouch promo animation",
            "video": "media/video/mg-polysleep-polycouch.mp4",
            "dur": "0:10"
          }
        ]
      }
    ]
  },
  {
    "id": "equip-church",
    "cat": "graphics",
    "title": "Equip Church",
    "client": "Equip Church",
    "kind": "Event social posts",
    "role": "Graphic Designer",
    "format": "Instagram & Facebook posts",
    "desc": "Social graphics announcing church events, sized for portrait feed posts and stories.",
    "cover": "media/img/gr-church-baptism.webp",
    "sections": [
      {
        "label": "Social posts",
        "layout": "grid3",
        "items": [
          {
            "title": "Water Baptism",
            "sub": "Equip Church · Social post",
            "img": "media/img/gr-church-baptism.webp",
            "w": 1080,
            "h": 1350,
            "alt": "Equip Church water baptism poster"
          }
        ]
      }
    ]
  },
  {
    "id": "puma-hosts",
    "cat": "photography",
    "title": "PUMA Hosts",
    "client": "PUMA Philippines",
    "kind": "Brand portraits & campaign",
    "role": "Photographer",
    "format": "Portrait & campaign photography · BGC",
    "desc": "Brand portraits and campaign images of PUMA's hosts, shot on location in BGC for e-commerce and social.",
    "cover": "media/img/ph-puma-1.webp",
    "sections": [
      {
        "label": "Portraits & campaign",
        "note": "BGC",
        "layout": "masonry",
        "items": [
          {
            "title": "PUMA Hosts",
            "sub": "Brand portrait · BGC",
            "img": "media/img/ph-puma-1.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Portrait of a PUMA host in a track jacket"
          },
          {
            "title": "PUMA Hosts",
            "sub": "Brand portrait · BGC",
            "img": "media/img/ph-puma-2.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Low-angle portrait of a PUMA host among skyscrapers"
          },
          {
            "title": "PUMA Hosts",
            "sub": "Brand campaign · BGC",
            "img": "media/img/ph-puma-4.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Two PUMA hosts posing in the city"
          },
          {
            "title": "PUMA Hosts",
            "sub": "Brand portrait · BGC",
            "img": "media/img/ph-puma-3.webp",
            "w": 1067,
            "h": 1600,
            "alt": "PUMA host reaching toward the camera"
          },
          {
            "title": "PUMA Hosts",
            "sub": "Brand campaign · BGC",
            "img": "media/img/ph-puma-5.webp",
            "w": 1067,
            "h": 1600,
            "alt": "PUMA hosts walking through a park"
          }
        ]
      }
    ]
  },
  {
    "id": "cosova",
    "cat": "photography",
    "title": "Cosova Campaign",
    "client": "Cosova",
    "kind": "Holiday product campaign",
    "role": "Photographer",
    "format": "Product campaign photography",
    "desc": "A holiday campaign for Cosova mattresses: warm, lived-in scenes that sell comfort, not just a product.",
    "cover": "media/img/ph-cosova-1.webp",
    "featured": 4,
    "sections": [
      {
        "label": "Campaign",
        "note": "Holiday",
        "layout": "grid3",
        "items": [
          {
            "title": "Cosova Mattress",
            "sub": "Product campaign · Holiday",
            "img": "media/img/ph-cosova-1.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Model smiling on a Cosova mattress by a Christmas tree"
          },
          {
            "title": "Cosova Mattress",
            "sub": "Product campaign · Holiday",
            "img": "media/img/ph-cosova-3.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Close portrait of a model on a mattress"
          },
          {
            "title": "Cosova Mattress",
            "sub": "Product campaign · Holiday",
            "img": "media/img/ph-cosova-2.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Model seated on a Cosova mattress"
          }
        ]
      }
    ]
  },
  {
    "id": "ecommerce-sets",
    "cat": "photography",
    "title": "E-commerce Live-Selling Sets",
    "client": "Beauty & skincare brands",
    "kind": "Live-selling host photography",
    "role": "Photographer",
    "format": "E-commerce photography",
    "desc": "Host and product photography for live-selling sessions across skincare, beauty and makeup.",
    "cover": "media/img/ph-ecom-1.webp",
    "sections": [
      {
        "label": "Live-selling sets",
        "layout": "grid3",
        "items": [
          {
            "title": "Live Selling Set",
            "sub": "E-commerce · Skincare",
            "img": "media/img/ph-ecom-1.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Host presenting skincare products on a green set"
          },
          {
            "title": "Live Selling Set",
            "sub": "E-commerce · Beauty",
            "img": "media/img/ph-ecom-2.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Host presenting beauty products on a green set"
          },
          {
            "title": "Live Selling Set",
            "sub": "E-commerce · Makeup",
            "img": "media/img/ph-ecom-3.webp",
            "w": 900,
            "h": 1600,
            "alt": "Host demonstrating makeup products"
          }
        ]
      }
    ]
  },
  {
    "id": "aura-briguela",
    "cat": "photography",
    "title": "Studio Portraits",
    "client": "Aura Briguela",
    "kind": "Studio portrait session",
    "role": "Photographer",
    "format": "Studio portraits",
    "desc": "A studio portrait session with controlled light and a clean, editorial finish.",
    "cover": "media/img/ph-aura-3.webp",
    "sections": [
      {
        "label": "Portraits",
        "layout": "masonry",
        "items": [
          {
            "title": "Studio Portrait",
            "sub": "Aura Briguela",
            "img": "media/img/ph-aura-1.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Studio portrait of a woman on a white sofa"
          },
          {
            "title": "Studio Portrait",
            "sub": "Aura Briguela",
            "img": "media/img/ph-aura-3.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Woman lounging on a sofa in a studio"
          },
          {
            "title": "Studio Portrait",
            "sub": "Aura Briguela",
            "img": "media/img/ph-aura-2.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Woman resting her chin on her hand"
          }
        ]
      }
    ]
  },
  {
    "id": "lifestyle-sessions",
    "cat": "photography",
    "title": "Family & Couple Sessions",
    "client": "Private clients",
    "kind": "Outdoor lifestyle sessions",
    "role": "Photographer",
    "format": "Lifestyle photography",
    "desc": "Outdoor family and couple sessions: relaxed direction, natural light and candid moments in between the posed ones.",
    "cover": "media/img/ph-family-1.webp",
    "sections": [
      {
        "label": "Family sessions",
        "note": "Outdoor lifestyle",
        "layout": "masonry",
        "items": [
          {
            "title": "Outdoor Family Session",
            "sub": "Lifestyle",
            "img": "media/img/ph-family-1.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Three siblings laughing together outdoors"
          },
          {
            "title": "Outdoor Family Session",
            "sub": "Candid",
            "img": "media/img/ph-family-3.webp",
            "w": 1219,
            "h": 1600,
            "alt": "Parents and child making playful faces"
          },
          {
            "title": "Outdoor Family Session",
            "sub": "Lifestyle",
            "img": "media/img/ph-family-5.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Family group portrait under trees"
          },
          {
            "title": "Outdoor Family Session",
            "sub": "Candid",
            "img": "media/img/ph-family-4.webp",
            "w": 1073,
            "h": 1600,
            "alt": "Child on a father's shoulders"
          },
          {
            "title": "Outdoor Family Session",
            "sub": "Lifestyle",
            "img": "media/img/ph-family-2.webp",
            "w": 1067,
            "h": 1600,
            "alt": "Parents hugging their son in sunglasses"
          },
          {
            "title": "Outdoor Family Session",
            "sub": "Candid",
            "img": "media/img/ph-family-6.webp",
            "w": 1600,
            "h": 1056,
            "alt": "Family kiss shared outdoors"
          }
        ]
      },
      {
        "label": "Couple sessions",
        "note": "Outdoor lifestyle",
        "layout": "grid2",
        "items": [
          {
            "title": "Couple Session",
            "sub": "Lifestyle",
            "img": "media/img/ph-couple-1.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Couple laughing on a tree-lined path"
          },
          {
            "title": "Couple Session",
            "sub": "Lifestyle",
            "img": "media/img/ph-couple-2.webp",
            "w": 1600,
            "h": 1067,
            "alt": "Couple smiling close together outdoors"
          }
        ]
      }
    ]
  },
  {
    "id": "visual-perspectives",
    "cat": "photography",
    "title": "Visual Perspectives Street Series",
    "client": "Personal street series",
    "kind": "Street photography",
    "role": "Photographer",
    "format": "Street & documentary",
    "desc": "Street and everyday stories from my photography page, Visual Perspectives.",
    "cover": "works/p-hapil.webp",
    "sections": [
      {
        "label": "Street & stories",
        "layout": "masonry",
        "items": [
          {
            "title": "Morning Shoot",
            "sub": "Street · South Cembo, Taguig",
            "img": "works/p-morning.webp",
            "w": 426,
            "h": 598,
            "alt": "Street portrait of a man by a gate"
          },
          {
            "title": "Hapil",
            "sub": "Street series · Visual Perspectives",
            "img": "works/p-hapil.webp",
            "w": 798,
            "h": 532,
            "alt": "Woman with a dog at a cafe"
          },
          {
            "title": "Pet Portrait",
            "sub": "Visual Perspectives",
            "img": "photos/cat.webp",
            "w": 800,
            "h": 534,
            "alt": "Black cat resting"
          },
          {
            "title": "Muni-muni",
            "sub": "Street series · Visual Perspectives",
            "img": "works/p-munimuni.webp",
            "w": 798,
            "h": 532,
            "alt": "Man reading alone at a store window"
          }
        ]
      }
    ]
  },
  {
    "id": "momoyo",
    "cat": "motion",
    "title": "Momoyo",
    "client": "Momoyo",
    "kind": "Promos, product reels & app motion",
    "role": "Motion Designer · Video Editor",
    "format": "Animated social video · 9:16 & 16:9",
    "desc": "Ongoing motion content for Momoyo: Christmas promo mechanics, an animated top-sales ranking, a Foodpanda collab, product reels and an iced coffee float film.",
    "cover": "media/video/mg-momoyo-christmas.jpg",
    "featured": 3,
    "featuredPiece": "Calamansi Series",
    "sections": [
      {
        "label": "Promos & campaigns",
        "layout": "grid3",
        "items": [
          {
            "title": "Christmas Promo",
            "sub": "Momoyo · Promo mechanics",
            "img": "media/video/mg-momoyo-christmas.jpg",
            "w": 960,
            "h": 540,
            "alt": "Momoyo Christmas promo animation",
            "video": "media/video/mg-momoyo-christmas.mp4",
            "dur": "0:29"
          },
          {
            "title": "Top Sales: Christmas Edition",
            "sub": "Momoyo · Animated ranking",
            "img": "media/video/mg-momoyo-topsales.jpg",
            "w": 960,
            "h": 540,
            "alt": "Momoyo top sales Christmas animation",
            "video": "media/video/mg-momoyo-topsales.mp4",
            "dur": "0:30"
          },
          {
            "title": "Local Deals Delivered",
            "sub": "Momoyo × Foodpanda",
            "img": "media/video/mg-momoyo-foodpanda.jpg",
            "w": 540,
            "h": 960,
            "alt": "Momoyo and Foodpanda app animation",
            "video": "media/video/mg-momoyo-foodpanda.mp4",
            "dur": "0:15"
          }
        ]
      },
      {
        "label": "Product reels",
        "layout": "grid3",
        "items": [
          {
            "title": "Calamansi Series",
            "sub": "Momoyo · Product reel",
            "img": "media/video/mg-momoyo-calamansi.jpg",
            "w": 540,
            "h": 960,
            "alt": "Momoyo calamansi drink animation",
            "video": "media/video/mg-momoyo-calamansi.mp4",
            "dur": "0:12"
          },
          {
            "title": "Momoyo Got It All",
            "sub": "Momoyo · Product swipe",
            "img": "media/video/mg-momoyo-handswipe.jpg",
            "w": 540,
            "h": 960,
            "alt": "Momoyo product swipe animation",
            "video": "media/video/mg-momoyo-handswipe.mp4",
            "dur": "0:12"
          },
          {
            "title": "Iced Coffee Float",
            "sub": "Momoyo · Product reel",
            "img": "media/video/br-momoyo-float.jpg",
            "w": 540,
            "h": 960,
            "alt": "Momoyo iced coffee float video",
            "video": "media/video/br-momoyo-float.mp4",
            "dur": "0:16"
          }
        ]
      }
    ]
  },
  {
    "id": "karas-cupcakes",
    "cat": "motion",
    "title": "Kara's Cupcakes",
    "client": "Kara's Cupcakes",
    "kind": "Social motion",
    "role": "Motion Designer",
    "format": "Animated social post · 4:5",
    "desc": "A playful animated poll post asking followers to pick their favourite cupcake.",
    "cover": "media/video/mg-karas-cupcake.jpg",
    "sections": [
      {
        "label": "Social motion",
        "layout": "grid3",
        "items": [
          {
            "title": "What's Your Favorite Cupcake?",
            "sub": "Kara's Cupcakes · Social motion",
            "img": "media/video/mg-karas-cupcake.jpg",
            "w": 640,
            "h": 800,
            "alt": "Kara's Cupcakes motion graphic",
            "video": "media/video/mg-karas-cupcake.mp4",
            "dur": "0:14"
          }
        ]
      }
    ]
  },
  {
    "id": "aldiz-halloween",
    "cat": "motion",
    "title": "Enchanted Halloween 2025",
    "client": "Aldiz Corporation",
    "kind": "Event teaser",
    "role": "Motion Designer",
    "format": "Animated event teaser",
    "desc": "A teaser video for Aldiz Corporation's Enchanted Halloween 2025 event.",
    "cover": "media/video/mg-aldiz-halloween.jpg",
    "sections": [
      {
        "label": "Event teaser",
        "layout": "grid2",
        "items": [
          {
            "title": "Enchanted Halloween 2025",
            "sub": "Aldiz Corporation · Event teaser",
            "img": "media/video/mg-aldiz-halloween.jpg",
            "w": 960,
            "h": 640,
            "alt": "Aldiz Enchanted Halloween animation",
            "video": "media/video/mg-aldiz-halloween.mp4",
            "dur": "0:30"
          }
        ]
      }
    ]
  },
  {
    "id": "ecommerce-shortform",
    "cat": "video",
    "title": "E-commerce Short-form",
    "client": "PUMA, Red Ribbon, Huawei, Canon, JBL, P&G and more",
    "kind": "Short-form product & promo videos",
    "role": "Video Editor",
    "format": "TikTok Shop & Reels · 9:16",
    "desc": "Fast, scroll-stopping product and promo edits for marketplace and TikTok Shop campaigns across sportswear, food, tech and beauty brands.",
    "cover": "media/video/ve-puma-campaign.jpg",
    "featured": 1,
    "sections": [
      {
        "label": "Sportswear",
        "note": "PUMA",
        "layout": "grid4",
        "items": [
          {
            "title": "Campaign Content",
            "sub": "PUMA · Short form",
            "img": "media/video/ve-puma-campaign.jpg",
            "w": 540,
            "h": 960,
            "alt": "PUMA campaign video",
            "video": "media/video/ve-puma-campaign.mp4",
            "dur": "0:15"
          },
          {
            "title": "Run Club",
            "sub": "PUMA · Short form",
            "img": "media/video/ve-puma-sgo.jpg",
            "w": 540,
            "h": 960,
            "alt": "PUMA running video",
            "video": "media/video/ve-puma-sgo.mp4",
            "dur": "0:16"
          },
          {
            "title": "Sneaker Wall Pre-hype",
            "sub": "PUMA · 11.11",
            "img": "media/video/ve-puma-prehype.jpg",
            "w": 540,
            "h": 960,
            "alt": "PUMA sneaker wall video",
            "video": "media/video/ve-puma-prehype.mp4",
            "dur": "0:11"
          }
        ]
      },
      {
        "label": "Food",
        "note": "Red Ribbon",
        "layout": "grid4",
        "items": [
          {
            "title": "Petite Cake Live",
            "sub": "Red Ribbon · TikTok Shop",
            "img": "media/video/ve-redribbon-1.jpg",
            "w": 540,
            "h": 960,
            "alt": "Red Ribbon TikTok video",
            "video": "media/video/ve-redribbon-1.mp4",
            "dur": "0:17"
          },
          {
            "title": "Birthday Cakes",
            "sub": "Red Ribbon · TikTok Shop",
            "img": "media/video/ve-redribbon-2.jpg",
            "w": 540,
            "h": 960,
            "alt": "Red Ribbon birthday cake video",
            "video": "media/video/ve-redribbon-2.mp4",
            "dur": "0:43"
          }
        ]
      },
      {
        "label": "Tech & retail",
        "note": "Huawei · Canon · JBL · Abenson",
        "layout": "grid4",
        "items": [
          {
            "title": "FreeBuds",
            "sub": "Huawei · Product reel",
            "img": "media/video/ve-huawei.jpg",
            "w": 540,
            "h": 960,
            "alt": "Huawei earbuds video",
            "video": "media/video/ve-huawei.mp4",
            "dur": "0:25"
          },
          {
            "title": "11.11 Double Digit Sale",
            "sub": "Canon · Promo",
            "img": "media/video/ve-canon.jpg",
            "w": 540,
            "h": 960,
            "alt": "Canon 11.11 sale video",
            "video": "media/video/ve-canon.mp4",
            "dur": "0:18"
          },
          {
            "title": "Onward Earbuds",
            "sub": "JBL · Product reel",
            "img": "media/video/ve-jbl-onward.jpg",
            "w": 540,
            "h": 960,
            "alt": "JBL earbuds video",
            "video": "media/video/ve-jbl-onward.mp4",
            "dur": "0:21"
          },
          {
            "title": "Smartphone Feature",
            "sub": "Abenson · Retail",
            "img": "media/video/ve-abenson.jpg",
            "w": 540,
            "h": 960,
            "alt": "Abenson smartphone video",
            "video": "media/video/ve-abenson.mp4",
            "dur": "0:19"
          }
        ]
      },
      {
        "label": "Beauty & personal care",
        "note": "Some By Mi · Skin1004 · Avon · Kotex · P&G",
        "layout": "grid4",
        "items": [
          {
            "title": "Brand Content",
            "sub": "Some By Mi · Skincare",
            "img": "media/video/ve-somebymi.jpg",
            "w": 540,
            "h": 960,
            "alt": "Some By Mi skincare video",
            "video": "media/video/ve-somebymi.mp4",
            "dur": "0:23"
          },
          {
            "title": "Centella Ampoule",
            "sub": "Skin1004 · Skincare",
            "img": "media/video/ve-skin1004.jpg",
            "w": 540,
            "h": 960,
            "alt": "Skin1004 ampoule video",
            "video": "media/video/ve-skin1004.mp4",
            "dur": "0:17"
          },
          {
            "title": "Fragrance Feature",
            "sub": "Avon · Beauty",
            "img": "media/video/ve-avon.jpg",
            "w": 540,
            "h": 960,
            "alt": "Avon fragrance video",
            "video": "media/video/ve-avon.mp4",
            "dur": "0:12"
          },
          {
            "title": "Max Protect",
            "sub": "Kotex · Product reel",
            "img": "media/video/ve-kotex.jpg",
            "w": 540,
            "h": 960,
            "alt": "Kotex product video",
            "video": "media/video/ve-kotex.mp4",
            "dur": "0:20"
          },
          {
            "title": "Ariel Turbo Wash",
            "sub": "P&G · Product reel",
            "img": "media/video/ve-pg-tide.jpg",
            "w": 540,
            "h": 960,
            "alt": "Ariel detergent video",
            "video": "media/video/ve-pg-tide.mp4",
            "dur": "0:17"
          }
        ]
      }
    ]
  },
  {
    "id": "event-highlights",
    "cat": "video",
    "title": "Event Highlights & BTS",
    "client": "Some By Mi, RED and Sachzna",
    "kind": "Event highlight films",
    "role": "Videographer · Video Editor",
    "format": "Highlight reels · BTS",
    "desc": "Highlight films from brand events and behind-the-scenes coverage from photo and video shoots.",
    "cover": "media/video/ev-somebymi-fest.jpg",
    "sections": [
      {
        "label": "Highlights & BTS",
        "layout": "grid3",
        "items": [
          {
            "title": "K-Beauty Fest 2025",
            "sub": "Some By Mi · Event highlights",
            "img": "media/video/ev-somebymi-fest.jpg",
            "w": 960,
            "h": 540,
            "alt": "Some By Mi K-Beauty Fest highlights",
            "video": "media/video/ev-somebymi-fest.mp4",
            "dur": "0:45"
          },
          {
            "title": "Beauty on Set",
            "sub": "RED · Event highlights",
            "img": "media/video/ev-red-beauty.jpg",
            "w": 540,
            "h": 960,
            "alt": "RED beauty event highlights",
            "video": "media/video/ev-red-beauty.mp4",
            "dur": "0:33"
          },
          {
            "title": "Sachzna BTS",
            "sub": "Behind the scenes",
            "img": "media/video/ev-sachzna-bts.jpg",
            "w": 540,
            "h": 960,
            "alt": "Behind the scenes of a Sachzna shoot",
            "video": "media/video/ev-sachzna-bts.mp4",
            "dur": "0:30"
          }
        ]
      }
    ]
  },
  {
    "id": "giorno-crew",
    "cat": "video",
    "title": "Giorno Crew",
    "client": "Giorno Crew",
    "kind": "Ride film & bike reel",
    "role": "Videographer · Video Editor",
    "format": "Brand film · 9:16",
    "desc": "A ride film and bike reel for the Giorno Crew riders community.",
    "cover": "media/video/br-giorno-crew.jpg",
    "featured": 5,
    "sections": [
      {
        "label": "Films",
        "layout": "grid3",
        "items": [
          {
            "title": "Giorno Crew",
            "sub": "Ride film",
            "img": "media/video/br-giorno-crew.jpg",
            "w": 540,
            "h": 960,
            "alt": "Giorno Crew motorcycle ride film",
            "video": "media/video/br-giorno-crew.mp4",
            "dur": "1:12"
          },
          {
            "title": "Boss Alter",
            "sub": "Giorno Crew · Bike reel",
            "img": "media/video/br-boss-alter.jpg",
            "w": 540,
            "h": 960,
            "alt": "Motorcycle reel at night",
            "video": "media/video/br-boss-alter.mp4",
            "dur": "0:20"
          }
        ]
      }
    ]
  },
  {
    "id": "personal-films",
    "cat": "personal",
    "title": "Short Films & Vlogs",
    "client": "Personal channels",
    "kind": "Short films, vlogs & experiments",
    "role": "Director · Editor",
    "format": "Short film · Vlog · Concept ad",
    "desc": "Work made for my own channels, where I test ideas: short films, a concept ad, a worship film, a food vlog and a gear review.",
    "cover": "media/video/pc-shoeshiner.jpg",
    "sections": [
      {
        "label": "Short films & concepts",
        "layout": "grid4",
        "items": [
          {
            "title": "Shoeshiner",
            "sub": "Short film",
            "img": "media/video/pc-shoeshiner.jpg",
            "w": 540,
            "h": 960,
            "alt": "Still from the short film Shoeshiner",
            "video": "media/video/pc-shoeshiner.mp4",
            "dur": "1:27"
          },
          {
            "title": "Brand New Day",
            "sub": "Cinematic short",
            "img": "media/video/pc-avr-brand-new-day.jpg",
            "w": 540,
            "h": 960,
            "alt": "Cinematic short in window light",
            "video": "media/video/pc-avr-brand-new-day.mp4",
            "dur": "0:31"
          },
          {
            "title": "EOM4",
            "sub": "Cinematic short",
            "img": "media/video/pc-eom4.jpg",
            "w": 540,
            "h": 960,
            "alt": "Cinematic short at a desk",
            "video": "media/video/pc-eom4.mp4",
            "dur": "0:14"
          },
          {
            "title": "Tupperware: Netflix Edition",
            "sub": "Concept ad",
            "img": "media/video/pc-tupperware.jpg",
            "w": 960,
            "h": 540,
            "alt": "Tupperware concept ad",
            "video": "media/video/pc-tupperware.mp4",
            "dur": "0:20"
          }
        ]
      },
      {
        "label": "Worship film",
        "note": "Victory",
        "layout": "grid3",
        "items": [
          {
            "title": "I Offer My Life",
            "sub": "Victory · Worship film",
            "img": "media/video/pc-victory.jpg",
            "w": 540,
            "h": 960,
            "alt": "Worship service film",
            "video": "media/video/pc-victory.mp4",
            "dur": "1:23"
          }
        ]
      },
      {
        "label": "Vlogs & reviews",
        "layout": "grid3",
        "items": [
          {
            "title": "Koreanong Jigz",
            "sub": "Food vlog",
            "img": "media/video/pc-koreanong-jigz.jpg",
            "w": 960,
            "h": 540,
            "alt": "Grilled skewers food vlog",
            "video": "media/video/pc-koreanong-jigz.mp4",
            "dur": "0:25"
          },
          {
            "title": "Ulanzi VL120 Unboxing",
            "sub": "Gear review",
            "img": "media/video/pc-ulanzi-unboxing.jpg",
            "w": 540,
            "h": 960,
            "alt": "Ulanzi light unboxing",
            "video": "media/video/pc-ulanzi-unboxing.mp4",
            "dur": "0:22"
          }
        ]
      }
    ]
  }
];
