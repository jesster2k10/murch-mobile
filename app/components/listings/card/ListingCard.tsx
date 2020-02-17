// import React from 'react'
// import {StyleProp, TouchableOpacity, View, ViewStyle} from 'react-native'
// import {Listing} from 'types'
// import {ProgressiveImage} from 'components/image'
// import {Heading} from 'components/typography'
// import get from 'lodash/get'
// import {styles} from './styles'
// import {formatMoney} from 'util/format'

// interface ListingCardProps {
//   onPress?: () => void
//   listing: Listing
//   style?: StyleProp<ViewStyle>
//   imageHeight?: number
// }

// export class ListingCard extends React.PureComponent<ListingCardProps> {
//   public render(): JSX.Element {
//     const {onPress, style, imageHeight, listing} = this.props
//     return (
//       <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//         <View style={[styles.container, style]}>
//           <View
//             style={[
//               styles.imageContainer,
//               imageHeight ? {height: imageHeight} : {},
//             ]}>
//             <ProgressiveImage
//               style={[styles.image, imageHeight ? {height: imageHeight} : {}]}
//               containerStyle={[
//                 styles.image,
//                 imageHeight ? {height: imageHeight} : {},
//               ]}
//               initialHeight={imageHeight}
//               source={{
//                 uri: get(
//                   listing,
//                   'featuredImage.src.url',
//                   get(listing, 'featured_image.src.url'),
//                 ),
//               }}
//             />
//           </View>
//           <View style={styles.details}>
//             <Heading style={styles.heading}>{get(listing, 'title')}</Heading>
//             <Heading style={styles.price}>
//               {formatMoney(
//                 get(listing, 'price'),
//                 get(listing, 'currency', get(listing, 'shop.currency')),
//               )}
//             </Heading>
//           </View>
//         </View>
//       </TouchableOpacity>
//     )
//   }
// }
