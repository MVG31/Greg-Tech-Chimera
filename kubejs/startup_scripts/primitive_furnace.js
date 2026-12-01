const PrimitiveFurnaceBlocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
const PrimitiveFurnaceMachine = Java.loadClass(
  'com.gregtechchimera.primitivefurnaceui.PrimitiveFurnaceMachine'
)
const PrimitiveFurnaceRelativeDirection = Java.loadClass(
  'com.gregtechceu.gtceu.api.multiblock.util.RelativeDirection'
)

// Keep this custom machine's recipes separate from GTCEu's Primitive Blast Furnace.
GTCEuStartupEvents.registry('minecraft:recipe_type', event => {
  event.create('gtceu:primitive_furnace', 'gtceu:machine')
    .category('misc')
    .setEUIO('none')
    .setMaxIOSize(2, 1, 0, 0)
})

GTCEuStartupEvents.registry('gtceu:machine', event => {
  event.create('primitive_furnace', 'multiblock')
    .langValue('Primitive Furnace')
    .rotationState(RotationState.NON_Y_AXIS)
    .allowExtendedFacing(false)
    .recipeType('gtceu:primitive_furnace')
    .instanceFactory(info => new PrimitiveFurnaceMachine(info))
    .appearanceBlock(() => PrimitiveFurnaceBlocks.MUD_BRICKS)
    .pattern(definition => {
      return FactoryBlockPattern.start(
        PrimitiveFurnaceRelativeDirection.UP,
        PrimitiveFurnaceRelativeDirection.FRONT,
        PrimitiveFurnaceRelativeDirection.RIGHT
      )
        .slice('MMM', 'MMM', 'MMM')
        .slice('MMM', 'M#M', 'MCM')
        .slice('MMM', 'M#M', 'MMM')
        .slice('#M#', 'M#M', '#M#')
        .where('C', Predicates.controller(definition))
        .where('#', Predicates.air())
        .where('M', Predicates.blocks(PrimitiveFurnaceBlocks.MUD_BRICKS))
        .build()
    })
    .workableCasingModel(
      'minecraft:block/mud_bricks',
      'gtceu:block/multiblock/primitive_blast_furnace'
    )
})
