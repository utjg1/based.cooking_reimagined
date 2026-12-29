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

- Model submission files after [example_recipe.md](https://github.com/utjg1/based.cooking_reimagined/blob/master/submissions/example_recipe.md?plain=1) or other existing recipes. Put them in [`submissions/recipes/`](submissions/recipes/) for your submission.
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
- Try not to plagiarize existing recipes. I know there are only so many ways to skin a cat, but don't copy and paste recipes and directions you found elsewhere. All I care is that you
  thought about what you are writing and typed the words with your own two hands.

### Tags

Remember to add tags to your recipe, but try to use [tags already used by other recipes](https://based-cooking-reimagined.utjg1.workers.dev/tags/). You can add an emoji to a tag you create in the [styles file](site/static/style.css) if you wish.

Tags for dietary restrictions are appreciated.

### Images

Images are optional and stored in [`submissions/pictures/`](submissions/pictures/).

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
i.e. `/pictures/chicken-parmesan.webp`.

### Authorship

Author files are optional. You may include a yaml file with your personal links/donation addresses in
`submissions/authors/your-name.yaml`. See [example_author.yaml](submissions/example_author.yaml) for acceptable fields or [mine](submissions/authors/utjg.yaml) as a
model. You can include: `website`, `donate` (general donation link), `email` or
crypto addresses as `btc`, `xmr` and `eth`.

If you don't make an author file, just put your name on the recipe's author: line. Pick a name that isn't already in the [authors folder](submissions/authors/).

### Submitting Your Contribution

In case you need a basic guide on the submission step by step, this is your place. If this is not sufficient help, feel free to email me your contribution or message me on GitHub.

If you are familiar with Git, all you need to do is fork the repo and open a pull request to `master`. If you are not familiar, below is a step by step guide.

1. Login to GitHub or [create an account](https://github.com/signup) if you do not already have one.
2. [Click here to start a new recipe](https://github.com/utjg1/based.cooking_reimagined/new/master/submissions/recipes?filename=my-dish.md). Use the text in [recipe example](https://github.com/utjg1/based.cooking_reimagined/blob/master/submissions/example_recipe.md?plain=1) to help you get the format if needed.
   - If GitHub asks you to fork the repository, say yes. It is a personal copy of this repository for you to work in before you submit changes.
3. Write your recipe.
4. Change `my-dish.md` to the name of your dish, like `chicken-parmesan.md`.
5. If you want an author file too, repeat these steps, but [start here instead](https://github.com/utjg1/based.cooking_reimagined/new/master/submissions/authors?filename=your-name.yaml) and use the [author example](submissions/example_author.yaml).
6. Click **Commit changes**, then **Propose changes**. This saves your work on your copy.
7. Click **Create pull request**, then **Create pull request** again on the next page. This will allow me to view your proposed changes.
   - If you have a picture you weren't sure how to add or had it in the wrong format, send it to me in the description box of this step.

That's everything. Then I will be able to review your changes and decide whether to add it to this repository. If some changes are needed, I may message you or make the changes on my end if they are simple and obvious (such as something being slightly misformatted or a misspelling).
   

## License

This website and all its content is in the public domain, except for the parts of the layout that come from Luke Smith's Lugo theme, which has no stated licence.
By submitting text or images or anything else to this repository,
you waive any pretense of ownership to it,
although you are welcome and recommended to give yourself credit
at the bottom of a submitted page for you adding it
(including personal or donation links).
