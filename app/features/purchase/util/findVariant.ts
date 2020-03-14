import {Purchase_listing} from 'generated/Purchase_listing.graphql'

const findVariant = (
  variants: Purchase_listing['variants'],
  chosenOptions: Record<number, string>,
) => {
  const option1 = chosenOptions[1] || null
  const option2 = chosenOptions[2] || null
  const option3 = chosenOptions[3] || null

  return variants.find(
    variant =>
      variant.option1 === option1 &&
      variant.option2 === option2 &&
      variant.option3 === option3,
  )
}

export default findVariant
