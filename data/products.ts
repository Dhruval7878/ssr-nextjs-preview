export interface Product {
  title: string
  description: string
  image: string
}

export const products: Record<string, Product> = {
  headphone: {
    title: "UltraSmart Wireless Headphones",
    description: "Experience premium sound with noise cancellation and 24-hour battery life.",
    image: "https://www.boseindia.com/cdn/shop/files/imgi_496_51nR43.jpg?v=1753359949",
  },
  laptop: {
    title: "NextGen Laptop 15\"",
    description: "Powerful performance and sleek design for work and gaming.",
    image: "https://www.apple.com/v/macbook-air/x/images/overview/routers/compare_mbp_14_16__f7ovwhzitq6i_large.png",
  },
}
