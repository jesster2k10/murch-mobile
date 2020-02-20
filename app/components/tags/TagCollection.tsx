import React, {PureComponent} from 'react'
import {
  View,
  StyleSheet,
  FlatList,
  StyleProp,
  ViewStyle,
  ScrollViewProps,
} from 'react-native'
import {ButtonTheme} from 'theme'
import Tag from './Tag'

interface TagCollectionProps<T = any | null> {
  tags: any
  scrollable?: boolean
  listStyle?: StyleProp<ViewStyle>
  small?: boolean
  canBeDeleted?: boolean
  onTagPress?: (item: T) => void
  titleExtractor?: (item: any, index: number) => string
  keyExtractor?: (item: any, index: number) => string
  theme?: ButtonTheme
  selected?: T[]
  selectedTheme?: ButtonTheme
  themeExtractor?: (item: T, index: number) => ButtonTheme
}

export class TagCollection<T> extends PureComponent<
  TagCollectionProps<T> & Partial<ScrollViewProps>
> {
  public render(): JSX.Element {
    const {
      tags,
      titleExtractor,
      keyExtractor,
      scrollable,
      listStyle,
      canBeDeleted,
      small,
      onTagPress,
      theme,
      themeExtractor,
      selected,
      selectedTheme,
      ...props
    } = this.props
    const tagTheme = (item: T, index: number) => {
      if (selected && selected.includes(item) && selectedTheme) {
        return selectedTheme
      }

      if (themeExtractor) {
        return themeExtractor(item, index)
      }

      return theme || 'primary-contrast'
    }
    if (scrollable) {
      return (
        <View style={styles.container}>
          <FlatList<T>
            data={tags}
            keyExtractor={keyExtractor}
            renderItem={({item, index}): JSX.Element => (
              <Tag
                theme={tagTheme(item, index)}
                small={small}
                title={titleExtractor!(item, index)}
                onPress={onTagPress ? () => onTagPress(tags[index]) : undefined}
                canBeDeleted={canBeDeleted}
              />
            )}
            style={listStyle}
            horizontal
            {...props}
          />
        </View>
      )
    }

    return (
      <View style={styles.container}>
        {tags.map(
          (tag, index): JSX.Element => (
            <Tag
              theme={tagTheme(tag, index)}
              key={keyExtractor ? keyExtractor(tag, index) : index}
              small={small}
              title={titleExtractor!(tag, index)}
              canBeDeleted={canBeDeleted}
              onPress={onTagPress ? () => onTagPress(tag) : undefined}
            />
          ),
        )}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
})

// @ts-ignore
TagCollection.defaultProps = {
  titleExtractor: (item: any) => item,
  keyExtractor: (item: any) => item,
  scrollable: false,
  canBeDeleted: false,
}
