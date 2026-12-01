// [customrecipe] type=Shaped 3x3 | out=fluidlogistics:fluid_packager | in=minecraft:glass,gtceu:copper_plate,create:electron_tube,create:cardboard_block,create:copper_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('fluidlogistics:fluid_packager', 1),
    [
      'ABC',
      'BDB',
      'EBE'
    ],
    {
      A: 'minecraft:glass',
      B: 'gtceu:copper_plate',
      C: 'create:electron_tube',
      D: 'create:cardboard_block',
      E: 'create:copper_casing'
    }
  )
})
