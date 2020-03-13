type FilterType = 'categories' | 'price' | 'size' | 'brand' | 'shop'
type Filter = {
  title: string
  type: FilterType
}

const filters: Filter[] = [
  {
    title: 'Categories',
    type: 'categories',
  },
  {
    title: 'Price',
    type: 'price',
  },
  {
    title: 'Sizes',
    type: 'size',
  },
  {
    title: 'Brands',
    type: 'brand',
  },
  {
    title: 'Shop',
    type: 'shop',
  },
]

export default filters
