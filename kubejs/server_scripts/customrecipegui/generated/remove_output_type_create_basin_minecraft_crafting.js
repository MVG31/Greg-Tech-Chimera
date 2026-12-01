// [customrecipe] type=Remove | out=create:basin | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'create:basin', type: 'minecraft:crafting' })
})
