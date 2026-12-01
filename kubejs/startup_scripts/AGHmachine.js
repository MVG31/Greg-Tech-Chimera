GTCEuStartupEvents.registry('minecraft:recipe_type', event => {
  event.create('gtceu:advanced_greenhouse', 'gtceu:machine')
    .category('misc')
    .setEUIO('none')
    .setMaxIOSize(4, 4, 1, 0)
})
GTCEuStartupEvents.registry('gtceu:machine', event => {
  event.create('advanced_greenhouse', 'multiblock')
    .langValue('Advanced Greenhouse')
    .rotationState(RotationState.NON_Y_AXIS)
    .recipeType('advanced_greenhouse')
    .appearanceBlock(() => Block.getBlock('gtceu:steel_machine_casing'))
    .pattern(definition => {
      const itemIO = Predicates.abilities([
        PartAbility.IMPORT_ITEMS,
        PartAbility.EXPORT_ITEMS,
        PartAbility.IMPORT_FLUIDS,
        PartAbility.EXPORT_FLUIDS,
        PartAbility.STEAM_IMPORT_ITEMS,
        PartAbility.STEAM_EXPORT_ITEMS
      ]).setMaxGlobalLimited(8)

      return FactoryBlockPattern.start()
        .slice('deeeeeeed', 'efhppphfe', 'efhpqphfe', 'efhppphfe', 'eghhhhhge', 'beghhhgeb', 'aaegggeaa', 'caaeeeaaa')
        .slice('eiiiiiiie', 'faaaaaaaf', 'faaaaaaaf', 'faaaaaaaf', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiiiiie', 'jbkblbkbj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiiiiie', 'jlmmmmmlj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiniiie', 'jbmmommbj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiniiie', 'jbmmommbj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiniiie', 'jbmmommbj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiiiiie', 'jlmmmmmlj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiiiiie', 'jbkblbkbj', 'haaaaaaah', 'haaaaaaah', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('eiiiiiiie', 'faaaaaaaf', 'faaaaaaaf', 'faaaaaaaf', 'gfaaaaafg', 'bhaaaaahb', 'aahafahaa', 'aaahhhaaa')
        .slice('deeeeeeed', 'efaaaaafe', 'efaaaaafe', 'efaaaaafe', 'egfghgfge', 'beghfhgeb', 'aaefgfeaa', 'aaaeeeaaa')
        .slice('abbbbbbbc', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa')
        .where('a', Predicates.any())
        .where('b', Predicates.blocks('gtceu:rubber_slab'))
        .where('c', Predicates.any())
        .where('d', Predicates.blocks('tfmg:steel_casing'))
        .where('e', Predicates.blocks('tfmg:steel_casing'))
        .where('f', Predicates.blocks('tfmg:steel_truss'))
        .where('g', Predicates.blocks('tfmg:steel_frame'))
        .where('h', Predicates.blocks('create:framed_glass'))
        .where('i', Predicates.blocks('tfmg:hardened_planks'))
        .where('j', Predicates.blocks('tfmg:steel_scaffolding'))
        .where('k', Predicates.blocks('minecraft:composter'))
        .where('l', Predicates.blocks('gtceu:steel_pipe_casing'))
        .where('m', Predicates.blocks('minecraft:farmland'))
        .where('n', Predicates.blocks('create:brass_casing'))
        .where('o', Predicates.blocks('minecraft:water'))
        .where('p', Predicates.blocks('gtceu:solid_machine_casing').or(itemIO))
        .where('q', Predicates.controller(definition))
        .build()
    })
    .workableCasingModel(
      'gtceu:block/casings/solid/machine_casing_solid_steel',
      'gtceu:block/machines/ore_washer'
    )
})
