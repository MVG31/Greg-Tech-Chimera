// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_brewery | in=minecraft:glass,gtceu:hv_electric_pump,gtceu:copper_single_cable,gtceu:hv_machine_hull,gtceu:good_electronic_circuit,gtceu:cupronickel_spring
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_brewery', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'minecraft:glass',
      B: 'gtceu:hv_electric_pump',
      C: 'gtceu:copper_single_cable',
      D: 'gtceu:hv_machine_hull',
      E: 'gtceu:good_electronic_circuit',
      F: 'gtceu:cupronickel_spring'
    }
  )
})
