// [customrecipe] type=Remove | out=gtceu:hv_combustion | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:hv_combustion', type: 'minecraft:crafting' })
})
