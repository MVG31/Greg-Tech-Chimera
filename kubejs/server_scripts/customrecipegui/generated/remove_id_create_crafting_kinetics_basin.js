// [customrecipe] type=Remove | out=create:basin | in=create:crafting/kinetics/basin | heat=id
ServerEvents.recipes(event => {
  event.remove({ id: 'create:crafting/kinetics/basin' })
})
