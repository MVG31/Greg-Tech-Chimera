// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_arc_furnace | in=gtceu:gold_quadruple_cable,gtceu:graphite_dust,gtceu:advanced_integrated_circuit,gtceu:mv_machine_hull,gtceu:aluminium_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_arc_furnace', 1),
    [
      'ABA',
      'CDC',
      'EEE'
    ],
    {
      A: 'gtceu:gold_quadruple_cable',
      B: 'gtceu:graphite_dust',
      C: 'gtceu:advanced_integrated_circuit',
      D: 'gtceu:mv_machine_hull',
      E: 'gtceu:aluminium_plate'
    }
  )
})
