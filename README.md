# Based Cooking Website Reimagined

[https://based-cooking-reimagined.utjg1.workers.dev](https://based-cooking-reimagined.utjg1.workers.dev)

This is a simple cooking website where users can submit recipes.
There are no ads, trackers or cookies.

## History

This is a fork of the original [https://based.cooking](https://based.cooking) except with new management and a slightly different goal of being more personal to me, utjg.
The original repo can be found [here](https://github.com/lukesmithxyz/based.cooking).

This site is built with Hugo, using [Luke Smith's Lugo theme](https://github.com/lukesmithxyz/lugo). The theme was integrated into the repo with a subtree for specialized changes.

## Ways to contribute

- By adding a recipe.
- Make a recipe and take a nice picture of it if no nice picture already
  exists. Submitted images should be small `.webp` files ideally less than 100K
  or so.
- Fix errors in recipes or add minor improvements.

## Submission Guide

### General Rules

- Model submission files after [example.md](example.md). Put them in `submissions/recipes/`.
- File names should be the name of the dish with words separated by hyphens
  (`-`). Not underscores, and definitely not spaces.
- Have the recipe submitted be one you have made yourself at least once.
- The recipe you are submitting should be one you feel is of quality. Simple recipes are fine as long as you believe it is a good recipe.
- Recipe should not be gimmicky, that is, not one of those recipes designed for posting
  on social media exclusively and not for eating.
- You do not need to include amounts for ingredients if you believe it is not important.
- Don't include an image unless you took it yourself. Please put in a small
  amount of effort for lighting, plating, and other presentation necessities
  to make the dish visible, understandable, and maybe even appealing.
- Try not to plagarize existing recipes. I know there are only so many ways to skin a cat, but don't copy and paste recipes and directions you found elsewhere. All I care is that you
  thought about what you are writing and typed the words with your own two hands.

### Tags

Remember to add tags to your recipe, but try to use tags already used by other recipes. You can add an emoji to a tag you create in the styles file.

Tags for dietary restrictions are appreciated.

### Images

Images are optional and stored in `submissions/pictures/`.

Each recipe can have a title image at the top and perhaps several instructional
images if necessary.

Do not add stock images you found on the internet. Take a good picture yourself
of the dish created. If you make an existing recipe, you may add an image you made yourself.

Images should be in `.webp` format and with as small file size as possible. If
you submit an image for say, `chicken-parmesan.md`, it should be added as
`submissions/pictures/chicken-parmesan.webp`.

If you would like to add additional directional images,
they should be numbered with two digits like: `submissions/pictures/chicken-parmesan-01.webp`, etc.

In the recipe itself, leave out `submissions` and start the link with a slash,
i.e. `/pictures/chicken-parmesan.md`.

### Authorship

Author files are optional. You may include a yaml file with your personal links/donation addresses in
`submissions/authors/your-name.yaml`. See the example for acceptable fields or mine as a
model. You can include: `website`, `donate` (general donation link), `email` or
crypto addresses as `btc`, `xmr` and `eth`.

If you decide to not make an author file, you still need to add an author name that does not exist in the authors folder.

### Submitting Your Files



## License

This website and all its content is in the public domain, except for the parts of the layout that come from Luke Smith's Lugo theme, which has no stated licence.
By submitting text or images or anything else to this repository,
you waive any pretense of ownership to it,
although you are welcome and recommended to give yourself credit
at the bottom of a submitted page for you adding it
(including personal or donation links).
