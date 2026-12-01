// [customrecipe] type=Remove | out=create:basin | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'create:basin' })
})
