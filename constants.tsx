
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'toilet-paper',
    name: 'Toilet Paper',
    description: 'Essential Softness',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuS97SCpYDg8W3DucQ2lG7ZZEx-EphDqBqKXCtk-_wlVof0gZCL5sZYg-x49JfgHSBN1O38Gm3bFIPUZygesloTEN9lam5qGpJSfit_TWRMOdYJlV2dSHvP5fZColHQ7JhtHreMGVpmbQT6gp9ukKCScFyz8HfpdTSNmBmvcbbxBHbn4W2fdOubyHcQbb1CvCLciraaZTymxKm3K-HKsI5FE_YgB1LCngUodk7x5-qaJX_yFNDSM8fMbxil43Q58wGn1AY7mHMIeU'
  },
  {
    id: 'weaves',
    name: 'Weaves',
    description: 'Premium Texture',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVm8lQqVQ5ONTukXHVB_v2_rx2-H1jRitP5eQRmsFgclXF6NJ4WqUgu9JDYvSIEqy80Y9VwzdeT3NMtDygzOCVNDp2Vq3J4kmmy-51RnZAQXFzSn99SKnSadxqkzAqjY8F71c4AhVBPWViJ45p6DSKkHEjri-HT_BkbDW_Orxw3yjzVqoROtiTHu_HJdAsDedkYqjH9cwR8M6NkOyVp3XrTGWK5wOU2zgiLlTgerWng_xWjo6UEn4sGjxP0vD9i3WNTnRXq4WrHXo'
  },
  {
    id: 'sanitizers',
    name: 'Sanitizers',
    description: 'Germ Protection',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9WRmas7Zye1CHIpdfIVaygo5z3KLOjSGE91HzlzcYLHP2puyqXzkgRAeEpPksq7kij6NSEv_RPsLQcc2sso3aAg2oRJGKoJKYQHdNlTSl6IjHQgMbrwn29s4jnj5VWsZcDQdpuVu98CNvmYfP7RIJYmVEVoVXDztyo0Q0hj6fZGNNqECqfquq604xVO1plGEYuZVXDUszkkLUTJMlcgnc1OzopJ6cnHPru6PTg2JeNtdomApHj4vd1ArRgI8ZwJ0_74DCx7xWuWU'
  },
  {
    id: 'bundles',
    name: 'Value Bundles',
    description: 'Bulk Savings',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEy3H0tWBITg2yND_MRZ0qr4TvfhDpNLiwIof-aWh41bsdfi53VgdeSh_m-JesSRVzRk2J5ZLTVlaF_MFtgyjd6w3in7xaxW3GUDCcmLXbZ_1bZfabuRffgCkaYBeUEQSRqac_V4vJ-n9vgDW4UGBhP3G8UugYQIGzdiMUE05y34DzgorDPPLV2G1XF6KF12akZUFXwb9nAYUNId2ohF_apFtyFsPVOVxR9MiCkGFwyvw7ud4yLOJcAYx4V4_CHjeHbqS_BipVehI'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'UltraSoft 3-Ply Premium Tissue Mega Pack',
    category: 'Toilet Paper',
    price: 24.99,
    oldPrice: 29.99,
    rating: 4.9,
    reviews: 240,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJHknfLvrzxlY4bXELDGrCp1KZ9XJ-rueLtYflPpvXW8VjfVF9eDQtA6pU2HZ5HvShBtBBwh7TSx3XkVmEO3ifnk0eTLdZsXt8zzHsOi-k3aEtDJCaeGFNFUwN7GlJaN4pB7-Il_yYU90cqIpoCktFYcuzBusuiAVSRcdlMLHIhuReCc9a4fpqEBe9TCKihEoTeEjG6MuCnYp5QzdbThIUtSfHLvcCScWJw9kr0yRHqw6AvX45zrj_kE2oEkv53FYgQr-8eXyy8eI',
    badge: 'Best Seller',
    badgeColor: 'bg-green-500',
    description: 'Experience ultimate softness with our luxury 3-ply toilet paper. Densely packed for long-lasting value.',
    specs: ['Bamboo fiber', '24 Rolls', 'Septic Safe', '3-Ply']
  },
  {
    id: '2',
    name: 'Eco-Friendly Recycled Roll 12-Pack',
    category: 'Toilet Paper',
    price: 12.50,
    rating: 4.5,
    reviews: 86,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRVTulJxWJ7nJDeRKXnnC9x9bD1lG__PvzDX8zh87wPuIeFxZ7DQC8c3tdDEf81vSKMV0yfhF5R1yrH6jtS_Dny8Pl8CMod603di80cSIp1eFtENLhY4VEuxvIPhKAtx4z3DzW9qWQkR8kM_s9DjAPGEPFVj_T4qdbOHjKnyW5Jmolp_l7iSU2T4hH_syp5DzYye_CJWW1RhJ6ncD5NyklQNLHnmbDnzYCDU6B-dwFylmc24XDWaoTo2lXiTvGL65loAka8GNIfvI',
    badge: 'New',
    badgeColor: 'bg-primary',
    description: '100% recycled paper that doesn\'t compromise on comfort. Sustainable and soft.',
    specs: ['100% Recycled', '2-Ply', 'Chlorine-free']
  },
  {
    id: '3',
    name: 'Family Bulk Pack - 48 Rolls',
    category: 'Toilet Paper',
    price: 45.00,
    rating: 4.8,
    reviews: 1120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD20hZOVewrJ72VAqTwwafLJ_r5lleFedimdSVcCkkwIUrxCL_J06H9rM6YjpK5j8kMwVgr_ic75dYBawuO6b7tJ-siMMga1az7aMSsH8JiaY0WmEHdN9voDBjTfgFjx-Ea67Y6U2QnfDBf2JHcHS9CEZo79yq7BK8PDyRrEENXp6fwNa4MADrHBz8QWiIZfbFVTwnsrRsyyYhKGE0l9b2oWRuraa3Lm93rWq5gF5G2sW507rDdI8sz_Wa302BZZNVY816bBcdi5g',
    description: 'The ultimate value pack for large families. Soft, strong, and long-lasting.',
    specs: ['Bulk Value', '2-Ply', 'Standard Rolls']
  },
  {
    id: '4',
    name: 'Luxury Cotton Weave - Premium Texture',
    category: 'Weaves',
    price: 24.50,
    rating: 4.7,
    reviews: 56,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTURb_iLgx2SswKj5eFwahuV0Z9Rbft6rF-WXz-e-Sm8w_MS3VgGauwuDIl6Ya6AA0ldAz3pMGHMeZ-TkhVSEmzxhtAhkgShNKM6t6lTEPCynO6LDycmlc867r1P4IC4xN8QRNmmcjqeRXKqca8RQ0bR56lQOxjtp7AM6inzseg-5V7KSbl_sOfTtCd3CfYe6DxMbyxFBRYaYDWUzt1061f6mPkdapoalf8pO-A1kO1U56jl22ZaU0-9XRWeA7q1j-YhoT4b7pZl8',
    badge: 'Popular',
    badgeColor: 'bg-orange-500',
    description: 'Experience the soft touch of premium cotton weaves. Perfect for high-end bathrooms.',
    specs: ['100% Cotton', 'Highly Absorbent', 'Soft Texture']
  },
  {
    id: '5',
    name: 'Auto-Sense Hand Sanitizer Dispenser',
    category: 'Sanitizers',
    price: 45.00,
    rating: 4.9,
    reviews: 124,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcPLAIuurRPvf_2PsJozmWi7hNSWSIV8xFHLAO5kL0WZRVXL6c1NM1LdKtkBQr6NOgAm78vN1yx06JIWa6SJfYCGCQ_dyo41xdyjGTcETnVkygO83XuKQpTx3Slnl2q4x-SpbnIgBtN00gXAU3NM5BGgRaLqd-UZRSrPu2Xwc4lam_LtS7mbLL--X9MUGvh43xo0MIp2yPxS-AHMPWYvdVORXNLwAjdgBx-8s39X6P3K7LB_7SkMFF6PDQrhb9jcWnHaP-8HFAsnI',
    description: 'Touchless hygiene for your home or office. Modern, minimalist design.',
    specs: ['Battery Operated', 'Touch-free', 'Refillable']
  },
  {
    id: '6',
    name: 'Luxury Human Hair Weave - 18 inch',
    category: 'Weaves',
    price: 120.00,
    rating: 4.9,
    reviews: 42,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMQ_dK7Ba5cBpOT_9KOH_r6LB0uEA4Tj4NXM5aoylxjuxGH4_ex41-APjkprue9PUR9ax3ID3OQ5ehTezbnNiC0lgiacG7sP0UBosPrONTTzqTWnF-SHVz8z0M9ySJK9nsho5oCKrzSpqzLPTdi_fKvMI5fDva6eDQ8JJc7RF_6JQ53r26qaJ8uVG-lT_z23nkxqzm7zf-dINNfYmOVL6bP1sKe6kDLxTIUm7ZE15oAcTIHvM1nLGenjvlSj5K-_flsZq-M1w6Fw',
    badge: 'Premium',
    badgeColor: 'bg-purple-600',
    description: 'Silky, straight natural black human hair. Unmatched quality for a seamless look.',
    specs: ['100% Human Hair', '18 inches', 'Natural Black']
  }
];
