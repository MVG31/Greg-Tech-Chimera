// [customrecipe] type=Cutting | out=rubberworks:rubber_block | in=rubberworks:rubber_sheet_block
ServerEvents.recipes(event => {
  event.recipes.create.cutting(
    'rubberworks:rubber_block',
    'rubberworks:rubber_sheet_block'
  )
})
