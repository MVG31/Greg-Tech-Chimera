// [customrecipe] type=Milling | out=tfmg:limesand | in=create:limestone
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      'tfmg:limesand'
    ],
    'create:limestone'
  )
})
