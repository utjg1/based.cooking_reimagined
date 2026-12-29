# Based Cooking Website Reimagined

[https://based-cooking-reimagined.utjg1.workers.dev](https://based-cooking-reimagined.utjg1.workers.dev)

This is a simple cooking website where users can submit recipes.
There are no ads, trackers or cookies (unless recipes thereof).

This is a fork of the original [https://based.cooking](https://based.cooking) except with new management and a slightly different goal of being more personal to me, utjg.
The original repo can be found [here](https://github.com/lukesmithxyz/based.cooking).

This site is built with Hugo, using [my fork](https://github.com/utjg1/lugo_reimagined) of [Luke Smith's Lugo theme](https://github.com/lukesmithxyz/lugo). The theme is a submodule of this repo, so if you are planning on running a server of this, you will need to make sure you grab the submodules. If you are just contributing recipes, don't worry about this.

## Ways to contribute

- By adding a recipe.
- Make a recipe and take a nice picture of it if no nice picture already
  exists. Submitted images should be small `.webp` files ideally less than 100K
  or so.
- Fix errors in recipes or add minor improvements.

## Rules for submission

- Model submission files after [example.md](example.md). Put them in `submissions/recipes/`.
- File names should be the name of the dish with words separated by hyphens
  (`-`). Not underscores, and definitely not spaces.
- Have the recipe submitted be one you have made yourself at least once.
- Recipe should not be gimicky, that is, not on of those recipes made forposting
  on social media and not for eating.
- Don't include salt and pepper and other ubiquitous things in the ingredients
  list if they do not need to be mentioned.
- Don't include an image unless you took it yourself. Please put in a small
  amount of effort for lighting, plating, and other presentation necessities
  to make the dish look appealing.
- Please no recipes copied from or written directly by AI. I do not mind if you
  use AI to help you create pull requests or process your files or even if an AI was
  the original creator of the recipe you are submitting. All I care is that you
  wrote the words in the recipe with your own two hands.
- The recipe you are submitting be one you feel is of quality.

You may include a json file with your personal links/donation addresses in
`submissions/authors/your-name.json`. See mine (`submissions/authors/utjg.json`) for a
model. You can include: `website`, `donate` (general donation link), `email` or
crypto addresses as `btc`, `xmr` and `eth`.

### Tags

Remember to add tags to your recipe, but try to use tags already used by other recipes.

If your recipe contains no meat or dairy, include the `fasting` tag.
If it includes dairy but no milk, include the `cheesefare` tag.

### Images

Images are stored in `submissions/pictures/`.

Each recipe can have a title image at the top and perhaps several instructional
images if necessary.

Do not add stock images you found on the internet. Take a good picture yourself
of the actual dish created. If you make an existing recipe, you may add an image you made yourself.

Images should be in `.webp` format and with as small file size as possible. If
you submit an image for say, `chicken-parmesan.md`, it should be added as
`submissions/pictures/chicken-parmesan.webp`.

If you would like to add additional directional images,
they should be numbered with two digits like: `submissions/pictures/chicken-parmesan-01.webp`, etc.

In the recipe itself, leave out `submissions` and start the link with a slash,
i.e. `/pictures/...`.

## License

This website and all its content is in the public domain.
By submitting text or images or anything else to this repository,
you waive any pretense of ownership to it,
although you are welcome and recommended to give yourself credit
at the bottom of a submitted page for you adding it
(including personal or donation links).
