// GTCEu 8.0.0-SNAPSHOT
// Bloomery'nin çalışan sistemini pit kiln'e uyarlama

  const MCBlocks = Java.loadClass('net.minecraft.world.level.block.Blocks')

  // Bloomery and pit kiln have their own recipe types and UI classes.
  GTCEuStartupEvents.registry('minecraft:recipe_type', event => {
    event.create('gtceu:bloomery', 'gtceu:machine')
      .category('misc')
      .setMaxIOSize(4, 4, 0, 0)

    event.create('gtceu:pit_kiln_foundry', 'gtceu:machine')
      .category('misc')
      .setMaxIOSize(3, 3, 0, 0)
  })

  GTCEuStartupEvents.registry('gtceu:machine', event => {
    const BloomeryMachine = Java.loadClass(
      'com.gregtechchimera.primitivefurnaceui.BloomeryMachine'
    )
    const PitKilnFoundryMachine = Java.loadClass(
      'com.gregtechchimera.primitivefurnaceui.PitKilnFoundryMachine'
    )

    // --- BLOOMERY (EXACT) ---
    event.create('bloomery', 'multiblock')
      .langValue('Bloomery')
      .rotationState(RotationState.NON_Y_AXIS)
      .recipeType('bloomery')
      .instanceFactory(info => new BloomeryMachine(info))
      .appearanceBlock(() => MCBlocks.MUD_BRICKS)
      .pattern(definition => {
        const steamIn  = Predicates.abilities([PartAbility.STEAM_IMPORT_ITEMS])
          .setMaxGlobalLimited(3).setPreviewCount(1)
        const steamOut = Predicates.abilities([PartAbility.STEAM_EXPORT_ITEMS])
          .setMaxGlobalLimited(3).setPreviewCount(1)

        return FactoryBlockPattern.start()
          .slice('FFF', 'HCH', 'MMM', 'MMM')
          .slice('FPF', 'H#H', 'M#M', 'M#M')
          .slice('FFF', 'HHH', 'MMM', 'MMM')
          .where('C', Predicates.controller(definition))
          .where('P', Predicates.blocks(GTBlocks.CASING_BRONZE_PIPE.get()))
          .where('F', Predicates.blocks(GTBlocks.FIREBOX_BRONZE.get()))
          .where('M', Predicates.blocks(MCBlocks.MUD_BRICKS))
          .where('H', Predicates.blocks(MCBlocks.MUD_BRICKS).or(steamIn).or(steamOut))
          .where('#', Predicates.air())
          .build()
      })
      .workableCasingModel(
        'minecraft:block/mud_bricks',
        'gtceu:block/multiblock/primitive_blast_furnace'
      )

  // --- PIT KILN FOUNDRY (Bloomery system ile) ---
  event.create('pit_kiln_foundry', 'multiblock')
    .langValue('Pit Kiln Foundry')
    .rotationState(RotationState.NON_Y_AXIS)
    .recipeType('pit_kiln_foundry')
    .instanceFactory(info => new PitKilnFoundryMachine(info))
    .appearanceBlock(() => MCBlocks.MUD_BRICKS)
    .pattern(definition => {
      // Steam I/O opsiyonel (autoAbilities ile)
      const steamIn  = Predicates.abilities([PartAbility.STEAM_IMPORT_ITEMS])
        .setMaxGlobalLimited(2).setPreviewCount(1)
      const steamOut = Predicates.abilities([PartAbility.STEAM_EXPORT_ITEMS])
        .setMaxGlobalLimited(2).setPreviewCount(1)

      // 3x3x3 pattern: 26 mud brick + 1 controller + 1 içi boş
      return FactoryBlockPattern.start()
        .slice('MMM', 'MCM', 'MMM')  // Layer 0 (bottom)
        .slice('MMM', 'M#M', 'MMM')  // Layer 1 (içi boş, steam I/O)
        .slice('MMM', 'MMM', 'MMM')  // Layer 2 (top)
        .where('C', Predicates.controller(definition))
        .where('#', Predicates.air())
        .where('M', Predicates.blocks(MCBlocks.MUD_BRICKS)
          .or(steamIn)
          .or(steamOut)
        )
        .build()
    })
    .workableCasingModel(
      'minecraft:block/mud_bricks',
      'gtceu:block/multiblock/primitive_blast_furnace'
    )
})
