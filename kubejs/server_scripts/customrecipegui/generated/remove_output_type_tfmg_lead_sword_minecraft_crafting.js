// [customrecipe] type=Remove | out=tfmg:lead_sword | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_sword', type: 'minecraft:crafting' })
})
