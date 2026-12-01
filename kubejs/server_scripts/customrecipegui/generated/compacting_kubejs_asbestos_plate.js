// [customrecipe] type=Compacting | out=kubejs:asbestos_plate | in=kubejs:asbestos_mud | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      'kubejs:asbestos_plate'
    ],
    [
      'kubejs:asbestos_mud'
    ]
  ).heated()
})
