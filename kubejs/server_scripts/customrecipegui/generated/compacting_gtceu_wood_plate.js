// [customrecipe] type=Compacting | out=gtceu:wood_plate | in=gtceu:wood_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.compacting(
    [
      'gtceu:wood_plate'
    ],
    [
      'gtceu:wood_dust'
    ]
  ).heated()
})
