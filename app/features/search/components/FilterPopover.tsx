import React from 'react'
import {Popover, Form, TextRow} from 'components'
import {Formik} from 'formik'

interface FilterPopoverProps {
  visible: boolean
  onClose: () => void
}

const {SwitchRow, CheckRow} = Form

const FilterPopover = ({visible, onClose}: FilterPopoverProps) => {
  return (
    <Popover visible={visible} onClose={onClose} title="Filters" borderedHeader>
      <Formik initialValues={{}} onSubmit={console.log}>
        {() => (
          <Form>
            <TextRow title="Categories" small />
            <TextRow title="Price" small />
            <TextRow title="Sizes" small />
            <TextRow title="Brands" small />
            <TextRow title="Shops" small />
          </Form>
        )}
      </Formik>
    </Popover>
  )
}

export default FilterPopover
