// [customrecipe] type=Shaped 3x3 | out=gtceu:mv_assembler | in=gtceu:mv_robot_arm,gtceu:advanced_integrated_circuit,gtceu:mv_conveyor_module,gtceu:mv_machine_hull,gtceu:gold_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:mv_assembler', 1),
    [
      'ABA',
      'CDC',
      'EBE'
    ],
    {
      A: 'gtceu:mv_robot_arm',
      B: 'gtceu:advanced_integrated_circuit',
      C: 'gtceu:mv_conveyor_module',
      D: 'gtceu:mv_machine_hull',
      E: 'gtceu:gold_single_cable'
    }
  )
})
