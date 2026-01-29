
export type LayoutType = 'full' | 'center' | 'left' | 'right';

export interface GalleryItem {
    image: string;
    text?: string;
    layout: LayoutType;
}

export interface Project {
    id: string;
    title: string;
    location: string;
    year: string;
    type: string;
    area?: string;
    photographer?: string;
    description: string;
    gallery: GalleryItem[];
}

export const projects: Project[] = [
    {
        id: "01",
        title: "The Split House",
        location: "Kyoto, Japan",
        year: "2023",
        type: "Residential",
        area: "240 m²",
        photographer: "Kenji Sato",
        description: "A modern interpretation of traditional Kyoto townhouse architecture. The design focuses on the interplay of light and privacy, creating an inner sanctuary within a dense urban fabric.",
        gallery: [
            {
                layout: 'full',
                text: "The main facade uses charred timber cladding, a traditional technique known as Yakisugi, to ensure durability against the elements while blending with the historic neighborhood.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8fZmSMugw5OysFI2nFM7tiL7xmjhyMjii0l_PGRs3RmA4qzMfZ_kgd9i5RQ3wLVNL05ZOdgDKjjthmsZhBWI2tyBaoZ_zGdPe6LXKSUZR_3FzHDNiUdapQBkPTLNWh3ZlDOLMhSTPyLtiuWeR6nFvtuAX5-ZSTrH0GbBuOotkTp3oB8d-04UeJ0dhTGfqXEIEGLXhnsgTYG9HKtMGgCNxLJjWK7ZxnTfEAVt50gWgp2eMIHat7g5dsYDbOOi9rPytXetMKTKheYSt"
            },
            {
                layout: 'right',
                text: "Detailed joinery visible in the entrance hall showcases the craftsmanship of local artisans.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLJViXQm7JhsAK_-eb-K4exiudz_J_xvCwTI7mGb8Qe8XnvwQOYUjOFy6CS_bNiu14uIg8QLC02jvSeMh54b56duVXdz608wDHGt4XyUjoKC0P8Oj7LE65x2ASlwx6zy_JRyvBfy1OzIzRMjuw1OHauUd-ZNYkXYookE1Nr0A_gqDfoyzczASOgtp-lhOFiUPuRbNMLVQMg4qY1QAeqBv0WmWGAGspW3vfmgP9cPIsFOLIjSL8FOKjQjqxGeccwi4dylBcxcfUYlmE"
            },
            {
                layout: 'left',
                text: "The living space is defined by its verticality, pulling the eye upwards towards the skylights that flood the interior with natural light.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRzS-KjbsMwpzTKBySEA9qgzbKcRVBXUI7OvzyJyTAD2kDo1pfEmkFtxP-9wMwBFkSuWr1TRI5aikr0dV37TBUN9N6R4I5rWeS9G8DLxeTSjjTp30uHSl5-GkS1a_oGHbhp2aSQBDp0Osx0Pswzw_pmdloNNwQB6H_CGw1ZrJSuUSd0tpArP_BYq8SczKlUBWK4-Efk4bYTWRCEWcjzp1V5LZIYO-z14bM24RQ31nrYXUK70J877UPAdvgiOq-z7J7-AM3Kr_LDFJK"
            },
            {
                layout: 'center',
                text: "The tea room opens up to a private courtyard garden, blurring the lines between interior and exterior.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDFG1ljukI1A4J_Op8eFxZS6QwVlTh64kwn_zD6CbACx1qfMoBwbNXRzFa_1s3iMPGgGlv8CAtHvol3u8FGf2uJ2om4Q1q88H_74CjHAQfGxgJa5abX0vzuYumRgZc7-o_7wqNz-Pk5iY3_zl8W6b8FveeWPUjoXA6FiPEyHMFmmiGa6xMIkv5Bf65jlq69-JzZMNajoUkPnmh4AaTJogeBIEw15nSokokSvL7eQdVaOLUPZ4wxvT1mhY5KTmB-vxjhpU9yXXMFj3v"
            }
        ]
    },
    {
        id: "02",
        title: "Urban Loft Conversion",
        location: "Berlin, Germany",
        year: "2022",
        type: "Interior Design",
        area: "180 m²",
        photographer: "Hans Muller",
        description: "An industrial conversion in the heart of Berlin. We stripped back years of renovations to reveal the original raw concrete structure, then introduced warm timber accents and soft textiles.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_Bf9FO8MLqBY5IyfIJAtJvVILejQpi-p5_VP_FAhaMO6Adw7sUvJDkRYpuTZnulNKvgo6mozFizBa3A50EeGLlUd4V8mQUhofS36-WJB8aCRjtk2YN1w1TQXmd261FLunGWRpYt1_BXBpa88f2aUfkKiM5syMYsUk3s4bulsTJUdAdqLs9-G9bx3PyBfxh3XDSBqUIjT4CiJXzGPTyZizCojDkVVi0jRdY8xTdtZA60uLbMZaODyJp9Ck_Vy8j0CyirCQPrtsU0uY"
            },
            {
                layout: 'center',
                text: "Custom millwork defines the living areas without the use of walls, maintaining the open plan feel.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRzS-KjbsMwpzTKBySEA9qgzbKcRVBXUI7OvzyJyTAD2kDo1pfEmkFtxP-9wMwBFkSuWr1TRI5aikr0dV37TBUN9N6R4I5rWeS9G8DLxeTSjjTp30uHSl5-GkS1a_oGHbhp2aSQBDp0Osx0Pswzw_pmdloNNwQB6H_CGw1ZrJSuUSd0tpArP_BYq8SczKlUBWK4-Efk4bYTWRCEWcjzp1V5LZIYO-z14bM24RQ31nrYXUK70J877UPAdvgiOq-z7J7-AM3Kr_LDFJK"
            }
        ]
    },
    {
        id: "03",
        title: "Nordic Pavilion",
        location: "Oslo, Norway",
        year: "2021",
        type: "Public",
        area: "1200 m²",
        description: "A public space designed to foster community interaction. The structure uses translucent materials to maximize daylight penetration.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBBDqB-JqwrILKSITDpFouBE7Uu0DRIdh5zeLEujTBfGi90D8fUB2N3XA1hrg9nDa9Ln0rtmRP9ic6FD8ePK5R2qMrkFu9Y4tY_6W9I9Ks7BgEAyLlCG2bsfLFv7VEISbd-3OyusMbnbQ_j6blSviB6yn41Sfd-zzTELbEaeN7j9wjcff_0lyx4ujrbtLdjPzBXhEUlv_vnCA0VT_Vbjz2PdY9yiSNPMgRUGq3pg69n7K9Dx6qmjMjOHBGlEAfjqgZyaZeQYf9ahtm"
            }
        ]
    },
    {
        id: "04",
        title: "Civic Center Hall",
        location: "London, UK",
        year: "2021",
        type: "Cultural",
        area: "3500 m²",
        description: "A grand civic gesture connecting the historic city center with the new financial district.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAL5Amq147t_1IGA2aONKfX1GMpkjGxJXcBpp6CVLmbIJ9VIh5Oa3a-4W67nqXcDoIHXB5hVqMU0sBezPgAYpHNmSvu-McRHsorE2cHYxlsk5-6rHBjbd0TKMoZbC22kH9eQMfIZcQ2dYD4TE5myjbPVcwlEzG9ObHlQlS8PKafB5QG-4SDPpgDR2FOIxh3aJNpx5TIWoskK2cDJ4bGINqTkOtOAzmS7bbd9LJtw9wqUrbgxykgsFM3MuZeKnvbigHP3gROob_jrun4"
            }
        ]
    },
    {
        id: "05",
        title: "Brutalist Retreat",
        location: "Swiss Alps",
        year: "2020",
        type: "Hospitality",
        area: "850 m²",
        description: "Nestled in the Swiss Alps, this retreat is designed to disappear into the landscape during winter.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrVibZEQ4DkNS9814lq2YvDLyqqMHmEWkyBtVGzcc7OYxPRnU0oLnKxxk995ZLzqO65-n4B1vQ0yUU-07KrzIuZR-bVjWBwEZgV-aJRsLt7aMyV-1EPu9yVxix7HLC5OwsmG9ytj68113krKJRfveWWRCS5fozVLnDea7pwNTzzQiWDMJAccrmwf6Ge1MVAN0tJj28FTYLU2ETVd3zX_xbewll240yRd43bdnnZam3rxHrpB7eMHhLnPBKw_O-3IkANmGHdHiXaHwK"
            }
        ]
    }
];
