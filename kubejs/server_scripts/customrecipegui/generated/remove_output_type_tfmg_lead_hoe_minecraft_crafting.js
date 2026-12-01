// [customrecipe] type=Remove | out=tfmg:lead_hoe | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_hoe', type: 'minecraft:crafting' })
})
