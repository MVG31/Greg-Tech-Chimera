// [customrecipe] type=Remove | out=tfmg:lead_shovel | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_shovel', type: 'minecraft:crafting' })
})
