// [customrecipe] type=Milling | out=gtceu:bio_chaff;gtceu:bio_chaff | in=gtceu:plant_ball
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      'gtceu:bio_chaff',
      'gtceu:bio_chaff'
    ],
    'gtceu:plant_ball'
  )
})
