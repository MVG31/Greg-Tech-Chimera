// [customrecipe] type=Shaped 3x3 | out=fluidlogistics:copper_frogport | in=minecraft:slime_ball,gtceu:wrought_iron_screw,gtceu:copper_plate,tfmg:steel_fluid_tank,create:copper_casing,create:electron_tube
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('fluidlogistics:copper_frogport', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'minecraft:slime_ball',
      B: 'gtceu:wrought_iron_screw',
      C: 'gtceu:copper_plate',
      D: 'tfmg:steel_fluid_tank',
      E: 'create:copper_casing',
      F: 'create:electron_tube'
    }
  )
})
