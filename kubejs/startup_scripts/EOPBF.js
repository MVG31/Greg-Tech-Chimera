const CoilWorkableElectricMultiblockMachine = Java.loadClass(
  'com.gregtechceu.gtceu.api.machine.multiblock.CoilWorkableElectricMultiblockMachine')

GTCEuStartupEvents.registry('minecraft:recipe_type', event => {
  event.create('gtceu:electric_ore_process_blast_furnace', 'gtceu:machine')
    .category('misc')
    .setEUIO('in')
    .setMaxIOSize(6, 6, 3, 3)
})

GTCEuStartupEvents.registry('gtceu:machine', event => {

  event.create('gtc_electric_ore_process_blast_furnace', 'multiblock')
    .langValue('Electric Ore Process Blast Furnace')
    .rotationState(RotationState.NON_Y_AXIS)
    .instanceFactory(info => new CoilWorkableElectricMultiblockMachine(info))
    .recipeType('gtceu:electric_ore_process_blast_furnace')

    .workableCasingModel(
      'tfmg:block/heavy_machinery_casing',
      'gtceu:block/multiblock/gcym/blast_alloy_smelter'
    )
    .pattern(definition => {
      const itemIO = Predicates.abilities([
        PartAbility.IMPORT_ITEMS,
        PartAbility.EXPORT_ITEMS,
        PartAbility.IMPORT_FLUIDS,
        PartAbility.EXPORT_FLUIDS
      ]).setMaxGlobalLimited(8)

      const energyIO = Predicates.abilities([PartAbility.INPUT_ENERGY])
        .setMinGlobalLimited(1).setMaxGlobalLimited(2)

      const maintenance = Predicates.abilities([PartAbility.MAINTENANCE])
        .setMinGlobalLimited(1).setMaxGlobalLimited(1)

      return FactoryBlockPattern.start()
        .slice("ddddabbba", "ddddaccca", "ddddaacaa", "ddddbbbbb", "dddddeeed", "ddddddfdd", "ddddddddd", "ddddddddd", "ddddddddd", "ddddddddd")
        .slice("BBBlbbbbb", "BSBlchdhc", "BBBlahdha", "ddddbhdhb", "ddddeiiie", "dddddfifd", "dddddfifd", "dddddfifd", "ddddddidd", "ddddddjdd")
        .slice("BBBlbbbbb", "Bkkkcdkdc", "BBBlcdkdc", "ddddbdkdb", "ddddeidie", "ddddfidif", "dddddidid", "dddddidid", "dddddidid", "dddddjdjd")
        .slice("BBBlbbbbb", "BBBlchdhc", "BBBlahdha", "ddddbhdhb", "ddddeiiie", "dddddfifd", "dddddfifd", "dddddfifd", "ddddddidd", "ddddddjdd")
        .slice("ddddabbba", "ddddaccca", "ddddaacaa", "ddddbbbbb", "dddddeeed", "ddddddfdd", "ddddddddd", "ddddddddd", "ddddddddd", "ddddddddd")

        .where("S", Predicates.controller(definition))
        .where("a", Predicates.blocks("gtceu:steel_firebox_casing"))
        .where("B", itemIO.or(maintenance).or(Predicates.blocks("tfmg:heavy_machinery_casing")))
        .where("b", Predicates.blocks("tfmg:heavy_machinery_casing"))
        .where("c", Predicates.heatingCoils())
        .where("d", Predicates.any())
        .where("e", energyIO.or(Predicates.blocks("tfmg:heavy_machinery_casing")))
        .where("f", Predicates.blocks("tfmg:zinc_frame"))
        .where("h", Predicates.blocks("tfmg:fireproof_chemical_vat"))
        .where("i", maintenance.or(Predicates.blocks("gtceu:heatproof_machine_casing")))
        .where("j", Predicates.blocks("gtceu:solid_machine_casing"))
        .where("k", Predicates.blocks("gtceu:steel_pipe_casing"))
        .where("l", Predicates.blocks("tfmg:cast_iron_frame"))
        .build()
    })
})  
