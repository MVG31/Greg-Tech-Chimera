// [customrecipe] type=Shaped 3x3 | out=createaddition:capacitor | in=gtceu:small_charcoal_dust,createdeco:zinc_sheet,gtceu:copper_plate,gtceu:wrought_iron_foil
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('createaddition:capacitor', 1),
    [
      'ABA',
      'ACA',
      'DDD'
    ],
    {
      A: 'gtceu:small_charcoal_dust',
      B: 'createdeco:zinc_sheet',
      C: 'gtceu:copper_plate',
      D: 'gtceu:wrought_iron_foil'
    }
  )
})
