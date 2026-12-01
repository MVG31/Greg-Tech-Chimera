// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_brewery | in=gtceu:tempered_glass,gtceu:mv_electric_pump,gtceu:gold_single_cable,gtceu:mv_machine_hull,gtceu:advanced_integrated_circuit,gtceu:nichrome_spring
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_brewery', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:tempered_glass',
      B: 'gtceu:mv_electric_pump',
      C: 'gtceu:gold_single_cable',
      D: 'gtceu:mv_machine_hull',
      E: 'gtceu:advanced_integrated_circuit',
      F: 'gtceu:nichrome_spring'
    }
  )
})
