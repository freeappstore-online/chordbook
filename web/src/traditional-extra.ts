import type { Song } from "./music";
// Historical lyric selections; these are our simple practice arrangements,
// not transcriptions of any modern recording. Provenance is retained per song.
const DATA: [string, string, string, number, string, string][] = [
  [
    "will-the-circle",
    "Will the Circle Be Unbroken",
    "G",
    95,
    `{section: Verse}
There are [G]loved ones in the glory,
Whose dear forms you often [C]miss;
When you [G]close your earthly [Em]story,
Will you [G]join them [D]in their [G]bliss?

{section: Chorus}
Will the [G]circle be unbroken,
By and by, by and [C]by?
Is a [G]better home a[Em]waiting
In the [G]sky, Lord, [D]in the [G]sky?`,
    "Ada R. Habershon / Charles H. Gabriel, 1907. Original hymn text; not the later Carter Family rewrite.",
  ],
  [
    "swing-low",
    "Swing Low, Sweet Chariot",
    "G",
    80,
    `{section: Chorus}
Swing [G]low, sweet [C]chari[G]ot,
Coming for to carry me [D]home.
Swing [G]low, sweet [C]chari[G]ot,
Coming for to [D]carry me [G]home.

{section: Verse}
I looked [G]over Jordan, and [C]what did I [G]see,
Coming for to carry me [D]home?
A [G]band of angels coming [C]after [G]me,
Coming for to [D]carry me [G]home.`,
    "Traditional spiritual, associated with Wallace Willis, nineteenth century.",
  ],
  [
    "wayfaring-stranger",
    "Wayfaring Stranger",
    "Am",
    80,
    `{section: Verse}
I am a [Am]poor wayfaring stranger,
While travelling through this world of [Dm]woe.
Yet there's no [Am]sickness, toil nor danger,
In that bright world to [E]which I [Am]go.

{section: Refrain}
I'm going [F]there to see my [C]father,
I'm going [F]there no more to [E]roam.
I'm only [Am]going over Jordan,
I'm only going [E]over [Am]home.`,
    "Traditional American spiritual, nineteenth century. Traditional verse selection.",
  ],
  [
    "down-riverside",
    "Down by the Riverside",
    "G",
    110,
    `{section: Verse}
Gonna [G]lay down my sword and shield,
Down by the riverside,
[D]Down by the riverside,
[G]Down by the riverside.
Gonna lay down my sword and shield,
Down by the riverside,
I ain't gonna study [D]war no [G]more.

{section: Chorus}
I ain't gonna study [C]war no more,
Ain't gonna study [G]war no more,
I ain't gonna study [D]war no [G]more.`,
    "Traditional spiritual; documented before 1920.",
  ],
  [
    "go-tell-mountain",
    "Go Tell It on the Mountain",
    "G",
    100,
    `{section: Chorus}
[G]Go, tell it on the mountain,
[D]Over the hills and [G]everywhere.
Go, tell it on the mountain,
That Jesus [D]Christ is [G]born.

{section: Verse}
While [G]shepherds kept their watching
O'er silent flocks by [D]night,
Be[G]hold throughout the heavens
There shone a [D]holy [G]light.`,
    "Traditional spiritual; published by John Wesley Work Jr. in 1907.",
  ],
  [
    "drunken-sailor",
    "Drunken Sailor",
    "Dm",
    120,
    `{section: Verse}
[Dm]What shall we do with a drunken sailor?
[C]What shall we do with a drunken sailor?
[Dm]What shall we do with a drunken sailor,
[C]Early in the [Dm]morning?

{section: Chorus}
[Dm]Way, hey, and up she rises,
[C]Way, hey, and up she rises,
[Dm]Way, hey, and up she rises,
[C]Early in the [Dm]morning.

{section: Verse 2}
[Dm]Put him in the longboat till he's sober,
[C]Put him in the longboat till he's sober,
[Dm]Put him in the longboat till he's sober,
[C]Early in the [Dm]morning.`,
    "Traditional sea shanty, nineteenth century.",
  ],
  [
    "leave-her-johnny",
    "Leave Her, Johnny",
    "C",
    90,
    `{section: Verse}
Oh, [C]the times are hard and the [F]wages [C]low,
[F]Leave her, Johnny, [C]leave her.
I guess it's time for [F]us to [C]go,
And it's [G]time for us to [C]leave her.

{section: Chorus}
[C]Leave her, Johnny, [F]leave [C]her,
Oh, [F]leave her, Johnny, [C]leave her.
For the voyage is done and the [F]winds don't [C]blow,
And it's [G]time for us to [C]leave her.`,
    "Traditional sea shanty, nineteenth century. Traditional verse and refrain selection.",
  ],
  [
    "shenandoah",
    "Shenandoah",
    "C",
    75,
    `{section: Verse 1}
Oh, [C]Shenandoah, I [F]long to [C]hear you,
A[F]way, you rolling [C]river.
Oh, Shenandoah, I [F]long to [C]hear you,
A[Am]way, I'm bound a[C]way,
Across the [G]wide Mis[C]souri.

{section: Verse 2}
Oh, [C]Shenandoah, I [F]love your [C]daughter,
A[F]way, you rolling [C]river.
For her I'd cross your [F]roaming [C]water,
A[Am]way, I'm bound a[C]way,
Across the [G]wide Mis[C]souri.`,
    "Traditional American folk song and sea shanty, nineteenth century.",
  ],
  [
    "spanish-ladies",
    "Spanish Ladies",
    "Am",
    105,
    `{section: Verse}
Fare[Am]well and adieu to you [G]Spanish [Am]ladies,
Farewell and adieu to you [C]ladies of [E]Spain;
For [Am]we've received orders for to [G]sail for old [Am]England,
But we hope in a short time to [E]see you a[Am]gain.

{section: Chorus}
We'll [Am]rant and we'll roar like [G]true British [Am]sailors,
We'll rant and we'll roar all a[C]long the salt [E]seas;
Un[Am]til we strike soundings in the [G]Channel of old [Am]England,
From Ushant to Scilly is [E]thirty-five [Am]leagues.`,
    "Traditional British naval song, documented in the eighteenth century.",
  ],
  [
    "wild-rover",
    "The Wild Rover",
    "G",
    110,
    `{section: Verse}
I've [G]been a wild rover for many's a [C]year,
And I've [G]spent all my money on [D]whiskey and [G]beer.
And now I'm returning with gold in great [C]store,
And I [G]never will play the wild [D]rover no [G]more.

{section: Chorus}
And it's [D]no, nay, never,
[G]No, nay, never, no [C]more,
Will I [G]play the wild rover,
No, [D]never, no [G]more.`,
    "Traditional folk song; versions documented in the nineteenth century.",
  ],
  [
    "molly-malone",
    "Molly Malone",
    "C",
    95,
    `{section: Verse}
In [C]Dublin's fair [Am]city, where the [Dm]girls are so [G]pretty,
I [C]first set my [Am]eyes on sweet [Dm]Molly Ma[G]lone.
As she [C]wheeled her wheel[Am]barrow through [Dm]streets broad and [G]narrow,
Crying [C]cockles and [Am]mussels, a[Dm]live, a[G]live, [C]oh!

{section: Chorus}
A[C]live, alive [Am]oh! A[Dm]live, alive [G]oh!
Crying [C]cockles and [Am]mussels, a[Dm]live, a[G]live, [C]oh!`,
    "Traditional Irish song, nineteenth century.",
  ],
  [
    "danny-boy",
    "Danny Boy",
    "C",
    75,
    `{section: Verse}
Oh, [C]Danny boy, the pipes, the [C7]pipes are [F]calling,
From glen to [C]glen, and down the mountainside.[G]
The [C]summer's gone, and all the [C7]roses [F]falling,
'Tis you, 'tis [C]you must [G]go and I must [C]bide.

{section: Refrain}
But come ye [F]back when [G]summer's in the [C]meadow,
Or when the [F]valley's [G]hushed and white with [C]snow.
'Tis I'll be [C]here in [C7]sunshine or in [F]shadow,
Oh, Danny [C]boy, oh, Danny [G]boy, I love you [C]so.`,
    "Words: Frederic Weatherly, 1913; traditional Londonderry Air.",
  ],
  [
    "loch-lomond",
    "Loch Lomond",
    "G",
    85,
    `{section: Verse}
By [G]yon bonnie banks and by [C]yon bonnie [G]braes,
Where the sun shines bright on Loch [D]Lomond,
Where [G]me and my true love were [C]ever wont to [G]gae,
On the bonnie, bonnie [D]banks of Loch [G]Lomond.

{section: Chorus}
Oh, [G]ye'll tak the high road and [C]I'll tak the [G]low road,
And I'll be in Scotland a[D]fore ye;
But [G]me and my true love will [C]never meet a[G]gain,
On the bonnie, bonnie [D]banks of Loch [G]Lomond.`,
    "Traditional Scottish song; published in 1841.",
  ],
  [
    "waltzing-matilda",
    "Waltzing Matilda",
    "G",
    105,
    `{section: Verse}
[G]Once a jolly swagman [D]camped by a billabong,
[G]Under the shade of a [C]coolibah tree,
And he [G]sang as he watched and [D]waited till his billy boiled,
[G]You'll come a-waltzing Ma[D]tilda with [G]me.

{section: Chorus}
[G]Waltzing Matilda, [C]waltzing Ma[G]tilda,
You'll come a-waltzing Ma[D]tilda with me,
And he [G]sang as he watched and [C]waited till his billy boiled,
[G]You'll come a-waltzing Ma[D]tilda with [G]me.`,
    "Words: Banjo Paterson, 1895. Traditional folk-song text selection.",
  ],
  [
    "red-river-valley",
    "Red River Valley",
    "G",
    90,
    `{section: Verse}
From this [G]valley they say you are leaving,
We will miss your bright eyes and sweet [D]smile,
For they [G]say you are taking the [C]sunshine
That has [G]brightened our [D]pathway a [G]while.

{section: Chorus}
Come and [G]sit by my side if you love me,
Do not hasten to bid me a[D]dieu,
But re[G]member the Red River [C]Valley,
And the [G]one who has [D]loved you so [G]true.`,
    "Traditional North American folk song, nineteenth century.",
  ],
  [
    "home-range",
    "Home on the Range",
    "G",
    85,
    `{section: Verse}
Oh, [G]give me a home where the [C]buffalo roam,
Where the [G]deer and the antelope [D]play,
Where [G]seldom is heard a dis[C]couraging word,
And the [G]skies are not [D]cloudy all [G]day.

{section: Chorus}
[G]Home, home on the [D]range,
Where the deer and the antelope [G]play,
Where seldom is heard a dis[C]couraging word,
And the [G]skies are not [D]cloudy all [G]day.`,
    "Words: Brewster M. Higley, 1872; music: Daniel E. Kelley.",
  ],
  [
    "clementine",
    "Oh My Darling, Clementine",
    "G",
    100,
    `{section: Verse}
In a [G]cavern, in a canyon,
Excavating for a [D]mine,
Dwelt a miner, forty-[G]niner,
And his [D]daughter Clemen[G]tine.

{section: Chorus}
Oh my [G]darling, oh my darling,
Oh my darling Clemen[D]tine,
You are lost and gone for[G]ever,
Dreadful [D]sorry, Clemen[G]tine.`,
    "Percy Montrose, 1884; traditional melody.",
  ],
  [
    "camptown-races",
    "Camptown Races",
    "G",
    120,
    `{section: Verse}
[G]Camptown ladies sing this song,
[D]Doo-dah! Doo-dah!
[G]Camptown racetrack's five miles long,
Oh! [D]Doo-dah [G]day!

{section: Chorus}
[G]Goin' to run all night,
[C]Goin' to run all [G]day,
I'll bet my money on the bobtail nag,
Somebody [D]bet on the [G]bay.`,
    "Stephen Foster, 1850. Selected verse and refrain in standard modern spelling.",
  ],
  [
    "bicycle-two",
    "Daisy Bell (Bicycle Built for Two)",
    "C",
    95,
    `{section: Chorus}
[C]Daisy, Daisy, [F]give me your answer [C]do.
[G]I'm half crazy, [C]all for the love of you.
It [C]won't be a stylish [F]marriage,
I [C]can't afford a [G]carriage.
But [C]you'll look [G]sweet upon the [C]seat
Of a [F]bicycle [G]built for [C]two.`,
    "Harry Dacre, 1892. Chorus selection.",
  ],
  [
    "take-ballgame",
    "Take Me Out to the Ball Game",
    "C",
    110,
    `{section: Chorus}
[C]Take me out to the [G]ball game,
Take me out with the [C]crowd.
[A7]Buy me some peanuts and [Dm]Cracker Jack,
[D7]I don't care if I [G]never get back.
Let me [C]root, root, root for the [G]home team,
If they don't win it's a [A7]shame.
For it's [F]one, [C]two, [A7]three strikes you're [Dm]out,
At the [G]old ball [C]game.`,
    "Jack Norworth / Albert Von Tilzer, 1908. Original chorus selection.",
  ],
  [
    "auld-robin",
    "Auld Robin Gray",
    "G",
    85,
    `{section: Verse}
[G]When the sheep are in the fauld, and the [C]kye at [G]hame,
And a' the world to sleep are [D]gane,
The [G]waes o' my heart fa' in [C]showers frae my [G]e'e,
While my gudeman lies [D]sound by [G]me.`,
    "Lady Anne Lindsay, 1772. Opening verse selection.",
  ],
  [
    "beautiful-dreamer",
    "Beautiful Dreamer",
    "C",
    80,
    `{section: Verse}
[C]Beautiful dreamer, wake unto me,
[G]Starlight and dewdrops are waiting for [C]thee;
Sounds of the rude world, heard in the day,
[G]Lulled by the moonlight have all passed a[C]way.

{section: Refrain}
[F]Beautiful dreamer, queen of my [C]song,
[D7]List while I woo thee with soft melo[G]dy;
[C]Gone are the cares of life's busy throng,
[G]Beautiful dreamer, awake unto [C]me.`,
    "Stephen Foster, published 1864. First verse and refrain selection.",
  ],
  [
    "aura-lee",
    "Aura Lee",
    "G",
    85,
    `{section: Verse}
[G]As the blackbird in the [A7]spring,
[D]Neath the willow [G]tree,
Sat and piped, I heard him [A7]sing,
[D]Singing Aura [G]Lee.

{section: Chorus}
[G]Aura Lee, [B7]Aura Lee,
[C]Maid of golden [G]hair;
[C]Sunshine came a[G]long with thee,
And [D]swallows in the [G]air.`,
    "Words: W. W. Fosdick; music: George R. Poulton, 1861. Original text, not Love Me Tender.",
  ],
  [
    "silent-night",
    "Silent Night",
    "G",
    75,
    `{section: Verse 1}
[G]Silent night, holy night,
[D]All is calm, [G]all is bright.
[C]Round yon virgin, [G]mother and child,
[C]Holy infant so [G]tender and mild,
[D]Sleep in heavenly [G]peace,
Sleep in [D]heavenly [G]peace.

{section: Verse 2}
[G]Silent night, holy night,
[D]Shepherds quake [G]at the sight;
[C]Glories stream from [G]heaven afar,
[C]Heavenly hosts sing [G]Alleluia,
[D]Christ the Saviour is [G]born,
Christ the [D]Saviour is [G]born.`,
    "Joseph Mohr / Franz Xaver Gruber, 1818. English translation: John Freeman Young, 1859.",
  ],
  [
    "jingle-bells",
    "Jingle Bells",
    "G",
    120,
    `{section: Verse}
[G]Dashing through the snow,
In a one-horse open [C]sleigh,
O'er the fields we [D]go,
Laughing all the [G]way.
Bells on bobtails ring,
Making spirits [C]bright,
What fun it is to [D]ride and sing
A sleighing song to[G]night!

{section: Chorus}
[G]Jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [A7]one-horse open [D]sleigh!
[G]Jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [D]one-horse open [G]sleigh!`,
    "James Lord Pierpont, 1857. Traditional verse and chorus text.",
  ],
  [
    "joy-world",
    "Joy to the World",
    "D",
    105,
    `{section: Verse}
[D]Joy to the world, the [A]Lord is [D]come!
Let [G]earth re[A]ceive her [D]King;
Let every heart pre[G]pare Him [D]room,
And heaven and nature sing,
And [A]heaven and nature sing,
And [D]heaven, and [G]heaven, and [D]nature [A]sing.[D]`,
    "Words: Isaac Watts, 1719. Tune: Antioch, nineteenth century.",
  ],
  [
    "deck-halls",
    "Deck the Halls",
    "G",
    115,
    `{section: Verse}
[G]Deck the halls with boughs of holly,
[C]Fa la la la [G]la, [D]la la la [G]la.
'Tis the season to be jolly,
[C]Fa la la la [G]la, [D]la la la [G]la.
[D]Don we now our [G]gay apparel,
[G]Fa la la, [C]la la la, [D]la la la.
[G]Troll the ancient Yuletide carol,
[C]Fa la la la [G]la, [D]la la la [G]la.`,
    "Traditional Welsh melody; English words: Thomas Oliphant, 1862.",
  ],
  [
    "o-christmas-tree",
    "O Christmas Tree",
    "G",
    90,
    `{section: Verse}
[G]O Christmas tree, O Christmas tree,
How [D]lovely are thy [G]branches!
O Christmas tree, O Christmas tree,
How [D]lovely are thy [G]branches!
Thy [C]boughs so green in [G]summertime
Do [C]bravely bear the [D]wintertime.
[G]O Christmas tree, O Christmas tree,
How [D]lovely are thy [G]branches!`,
    "Traditional German carol. Traditional English verse selection.",
  ],
  [
    "we-three-kings",
    "We Three Kings",
    "Em",
    85,
    `{section: Verse}
[Em]We three kings of [B7]Orient [Em]are,
Bearing gifts we [B7]traverse a[Em]far,
[G]Field and fountain, [D]moor and mountain,
[Am]Following [B7]yonder [Em]star.

{section: Chorus}
[G]O star of wonder, [C]star of [G]night,
Star with royal [C]beauty [G]bright,
[Em]Westward [D]leading, [C]still pro[D]ceeding,
[G]Guide us to thy [C]perfect [G]light.`,
    "John Henry Hopkins Jr., 1857. First verse and chorus selection.",
  ],
  [
    "god-rest",
    "God Rest Ye Merry, Gentlemen",
    "Em",
    95,
    `{section: Verse}
God [Em]rest ye merry, gentlemen,
Let nothing you dis[B7]may,
Re[Em]member Christ our Saviour
Was born on Christmas [B7]Day,
To [Am]save us all from [G]Satan's power
When [Em]we were gone as[D]tray;
O [G]tidings of [B7]comfort and [Em]joy,
Comfort and [D]joy,
O [G]tidings of [B7]comfort and [Em]joy.`,
    "Traditional English carol, eighteenth century.",
  ],
  [
    "first-noel",
    "The First Noel",
    "D",
    80,
    `{section: Verse}
The [D]first No[A]el, the [G]angel did [D]say,
Was to [G]certain poor [D]shepherds in [G]fields as they [A]lay;
In [D]fields where [A]they lay [G]keeping their [D]sheep,
On a [G]cold winter's [D]night that [G]was so [A]deep.

{section: Chorus}
No[D]el, No[A]el, No[G]el, No[D]el,
[G]Born is the [D]King of [G]Isra[A]el.[D]`,
    "Traditional English carol, published in the early nineteenth century.",
  ],
  [
    "what-child",
    "What Child Is This?",
    "Am",
    85,
    `{section: Verse}
What [Am]child is [C]this, who, [G]laid to [Em]rest,
On [Am]Mary's lap is [E]sleeping?
Whom [Am]angels [C]greet with [G]anthems [Em]sweet,
While [Am]shepherds watch are [E]keep[Am]ing?

{section: Chorus}
[C]This, this is [G]Christ the [Em]King,
Whom [Am]shepherds guard and [E]angels sing;
[C]Haste, haste to [G]bring Him [Em]laud,
The [Am]Babe, the Son of [E]Ma[Am]ry.`,
    "Words: William Chatterton Dix, 1865; traditional Greensleeves melody.",
  ],
  [
    "twinkle-star",
    "Twinkle, Twinkle, Little Star",
    "C",
    95,
    `{section: Verse}
[C]Twinkle, twinkle, [F]little [C]star,
[F]How I [C]wonder [G]what you [C]are.
Up a[F]bove the [C]world so [G]high,
[C]Like a [F]diamond [C]in the [G]sky.
[C]Twinkle, twinkle, [F]little [C]star,
[F]How I [C]wonder [G]what you [C]are.`,
    "Jane Taylor, 1806; traditional French melody.",
  ],
  [
    "row-boat",
    "Row, Row, Row Your Boat",
    "C",
    90,
    `{section: Round}
[C]Row, row, row your boat,
Gently down the [G]stream.
[C]Merrily, merrily, merrily, merrily,
[G]Life is but a [C]dream.`,
    "Traditional nursery song, nineteenth century.",
  ],
  [
    "frere-jacques",
    "Frère Jacques",
    "C",
    95,
    `{section: Round · French}
[C]Frère Jacques, frère Jacques,
Dormez-vous? [G]Dormez-[C]vous?
Sonnez les matines, sonnez les matines,
[G]Ding, dang, [C]dong! [G]Ding, dang, [C]dong!`,
    "Traditional French round, eighteenth century. Original French text.",
  ],
  [
    "au-clair-lune",
    "Au clair de la lune",
    "C",
    85,
    `{section: Verse · French}
[C]Au clair de la lune,
[G]Mon ami Pier[C]rot,
Prête-moi ta plume
[G]Pour écrire un [C]mot.
[F]Ma chandelle est [C]morte,
[G]Je n'ai plus de [C]feu;
Ouvre-moi ta porte,
[G]Pour l'amour de [C]Dieu.`,
    "Traditional French song, eighteenth century. Original French text.",
  ],
  [
    "london-bridge",
    "London Bridge Is Falling Down",
    "G",
    100,
    `{section: Verse}
[G]London Bridge is falling down,
[D]Falling down, [G]falling down.
London Bridge is falling down,
[D]My fair [G]lady.

{section: Verse 2}
[G]Build it up with wood and clay,
[D]Wood and clay, [G]wood and clay.
Build it up with wood and clay,
[D]My fair [G]lady.`,
    "Traditional English nursery rhyme.",
  ],
  [
    "old-macdonald",
    "Old MacDonald Had a Farm",
    "G",
    105,
    `{section: Verse}
[G]Old MacDonald [C]had a [G]farm,
E-I-[D]E-I-[G]O.
And on that farm he [C]had a [G]cow,
E-I-[D]E-I-[G]O.
With a moo moo here and a moo moo there,
Here a moo, there a moo, everywhere a moo moo.
Old MacDonald [C]had a [G]farm,
E-I-[D]E-I-[G]O.`,
    "Traditional American nursery song, published in the early twentieth century.",
  ],
  [
    "skip-lou",
    "Skip to My Lou",
    "C",
    115,
    `{section: Chorus}
[C]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[C]Lou, Lou, skip to my Lou,
[G]Skip to my Lou, my [C]darling.

{section: Verse}
[C]Lost my partner, what'll I do?
[G]Lost my partner, what'll I do?
[C]Lost my partner, what'll I do?
[G]Skip to my Lou, my [C]darling.`,
    "Traditional American folk dance song, nineteenth century.",
  ],
  [
    "shortnin-bread",
    "Shortnin’ Bread",
    "G",
    115,
    `{section: Chorus}
[G]Mama's little baby loves shortnin', shortnin',
Mama's little baby loves [D]shortnin' [G]bread.
Mama's little baby loves shortnin', shortnin',
Mama's little baby loves [D]shortnin' [G]bread.`,
    "Traditional African American folk song. Refrain selection.",
  ],
  [
    "grandfather-clock",
    "My Grandfather’s Clock",
    "G",
    95,
    `{section: Verse}
My [G]grandfather's [D]clock was too [G]large for the [C]shelf,
So it [G]stood ninety [D]years on the [G]floor;
It was taller by [D]half than the [G]old man him[C]self,
Though it [G]weighed not a [D]pennyweight [G]more.
It was [G]bought on the morn of the [C]day that he was [G]born,
And was always his [A7]treasure and [D]pride;
But it [G]stopped short, [D]never to [G]go a[C]gain,
When the [G]old [D]man [G]died.`,
    "Henry Clay Work, 1876. First verse selection.",
  ],
  [
    "ash-grove",
    "The Ash Grove",
    "G",
    85,
    `{section: Verse}
Down [G]yonder green valley, where [C]streamlets me[G]ander,
When twilight is fading, I [D]pensively rove;
Or at [G]the bright noontide in [C]solitude [G]wander,
Amid the dark shades of the [D]lonely ash [G]grove.`,
    "Traditional Welsh tune. English text: Thomas Oliphant, nineteenth century. Opening verse selection.",
  ],
  [
    "water-wide",
    "The Water Is Wide",
    "G",
    80,
    `{section: Verse 1}
The water is [G]wide, I cannot cross [C]o'er,
And neither [G]have I wings to [D]fly.
Give me a [G]boat that can carry [C]two,
And both shall [G]row, my [D]love and [G]I.

{section: Verse 2}
A ship there [G]is, and she sails the [C]sea,
She's loaded [G]deep, as deep can [D]be;
But not so [G]deep as the love I'm [C]in,
I know not [G]how I [D]sink or [G]swim.`,
    "Traditional British folk song, collected by Cecil Sharp in the early twentieth century.",
  ],
  [
    "nearer-my-god",
    "Nearer, My God, to Thee",
    "G",
    75,
    `{section: Verse}
[G]Nearer, my [C]God, to [G]Thee,
[D]Nearer to [G]Thee!
E'en though it [C]be a [G]cross
[D]That raiseth [G]me,
Still all my song would be,
Nearer, my [C]God, to [G]Thee,
Nearer, my [C]God, to [G]Thee,
[D]Nearer to [G]Thee!`,
    "Sarah Flower Adams, 1841. Tune: Bethany, Lowell Mason, 1856.",
  ],
  [
    "abide-with-me",
    "Abide with Me",
    "C",
    75,
    `{section: Verse}
[C]Abide with [F]me; fast [G]falls the even[C]tide;
The darkness [F]deepens; [G]Lord, with me a[C]bide.
When other [F]helpers [C]fail and comforts [G]flee,
[C]Help of the [F]helpless, [G]O abide with [C]me.`,
    "Henry Francis Lyte, 1847. Tune: Eventide, William Henry Monk, 1861.",
  ],
  [
    "holy-holy",
    "Holy, Holy, Holy",
    "D",
    85,
    `{section: Verse}
[D]Holy, holy, holy! [G]Lord God Al[D]mighty!
[A]Early in the [D]morning our [A]song shall rise to [D]Thee.
Holy, holy, holy! [G]Merciful and [D]mighty!
[Bm]God in three [G]persons, [D]blessed [A]Trini[D]ty!`,
    "Reginald Heber, 1826. Tune: Nicaea, John Bacchus Dykes, 1861.",
  ],
  [
    "when-johnny",
    "When Johnny Comes Marching Home",
    "Am",
    110,
    `{section: Verse}
When [Am]Johnny comes marching home again,
Hur[C]rah! Hur[G]rah!
We'll [Am]give him a hearty welcome then,
Hur[C]rah! Hur[E]rah!
The [Am]men will cheer and the ladies shout,
The [C]lads and lasses will [E]all turn out,
And we'll [Am]all feel gay when Johnny comes [E]marching [Am]home.`,
    "Patrick Gilmore, 1863. Original opening verse selection.",
  ],
  [
    "yankee-doodle",
    "Yankee Doodle",
    "G",
    110,
    `{section: Verse}
[G]Yankee Doodle went to town,
A-riding on a [D]pony;
[G]Stuck a feather in his cap
And [D]called it maca[G]roni.

{section: Chorus}
[C]Yankee Doodle keep it up,
[G]Yankee Doodle dandy,
[C]Mind the music and the step,
And [D]with the girls be [G]handy.`,
    "Traditional eighteenth-century American song.",
  ],
  [
    "america-beautiful",
    "America the Beautiful",
    "C",
    85,
    `{section: Verse}
O [C]beautiful for [G]spacious skies,
For [G7]amber waves of [C]grain,
For [C]purple mountain [F]majesties
A[G]bove the fruited [C]plain!
America! A[G]merica!
God shed His grace on [C]thee,
And [F]crown thy good with [C]brotherhood
From [G]sea to shining [C]sea!`,
    "Katharine Lee Bates, 1893; tune: Materna, Samuel A. Ward, 1882.",
  ],
  [
    "hard-times",
    "Hard Times Come Again No More",
    "G",
    80,
    `{section: Verse 1}
Let us [G]pause in life's pleasures and [C]count its many [G]tears,
While we all sup [Em]sorrow [D]with the [G]poor;
There's a [G]song that will linger for[C]ever in our [G]ears;
Oh! Hard times come a[D]gain no [G]more.

{section: Chorus}
'Tis the [G]song, the [C]sigh of the [G]weary,
Hard times, hard times, come again no [D]more.
Many [G]days you have lingered a[C]round my cabin [G]door;
Oh! Hard times come a[D]gain no [G]more.

{section: Verse 2}
While we [G]seek mirth and beauty and [C]music light and [G]gay,
There are frail forms [Em]fainting [D]at the [G]door;
Though their [G]voices are silent, their [C]pleading looks will [G]say,
Oh! Hard times come a[D]gain no [G]more.

{section: Chorus}
'Tis the [G]song, the [C]sigh of the [G]weary,
Hard times, hard times, come again no [D]more.
Many [G]days you have lingered a[C]round my cabin [G]door;
Oh! Hard times come a[D]gain no [G]more.

{section: Verse 3}
There's a [G]pale weeping maiden who [C]toils her life a[G]way,
With a worn heart whose [Em]better [D]days are [G]o'er;
Though her [G]voice would be merry, 'tis [C]sighing all the [G]day,
Oh! Hard times come a[D]gain no [G]more.

{section: Chorus}
'Tis the [G]song, the [C]sigh of the [G]weary,
Hard times, hard times, come again no [D]more.
Many [G]days you have lingered a[C]round my cabin [G]door;
Oh! Hard times come a[D]gain no [G]more.

{section: Verse 4}
'Tis a [G]sigh that is wafted a[C]cross the troubled [G]wave,
'Tis a wail that is [Em]heard up[D]on the [G]shore;
'Tis a [G]dirge that is murmured a[C]round the lowly [G]grave,
Oh! Hard times come a[D]gain no [G]more.

{section: Chorus}
'Tis the [G]song, the [C]sigh of the [G]weary,
Hard times, hard times, come again no [D]more.
Many [G]days you have lingered a[C]round my cabin [G]door;
Oh! Hard times come a[D]gain no [G]more.`,
    "Words and music: Stephen Collins Foster (1826–1864), 1854. Four historical verses and chorus. Source: https://www.loc.gov/item/2023809288/",
  ],
  [
    "sweet-by-and-by",
    "In the Sweet By-and-By",
    "G",
    90,
    `{section: Verse 1}
There's a [G]land that is [C]fairer than [G]day,
And by faith we can see it a[D]far,
For the [G]Father waits [C]over the [G]way
To prepare us a [D]dwelling place [G]there.

{section: Chorus}
In the [G]sweet by and [D]by,
We shall meet on that beautiful [G]shore,
In the sweet by and [C]by,
We shall [G]meet on that [D]beautiful [G]shore.

{section: Verse 2}
We shall [G]sing on that [C]beautiful [G]shore,
The melodious songs of the [D]blest,
And our [G]spirits shall [C]sorrow no [G]more,
Not a sigh for the [D]blessing of [G]rest.

{section: Chorus}
In the [G]sweet by and [D]by,
We shall meet on that beautiful [G]shore,
In the sweet by and [C]by,
We shall [G]meet on that [D]beautiful [G]shore.

{section: Verse 3}
To our [G]bountiful [C]Father a[G]bove,
We will offer the tribute of [D]praise,
For the [G]glorious [C]gift of his [G]love
And the blessing that [D]hallowed our [G]days.

{section: Chorus}
In the [G]sweet by and [D]by,
We shall meet on that beautiful [G]shore,
In the sweet by and [C]by,
We shall [G]meet on that [D]beautiful [G]shore.`,
    "Words: Sanford Fillmore Bennett (1836–1898); music: Joseph Philbrick Webster (1819–1875), 1868. Three historical verses and chorus. Source: https://digitalcommons.conncoll.edu/sheetmusic/1303/",
  ],
  [
    "minstrel-boy",
    "The Minstrel Boy",
    "G",
    85,
    `{section: Verse 1}
The [G]Minstrel Boy to the [C]war is [G]gone,
In the ranks of [Em]death you'll [Am]find [D]him;
His [G]father's sword he has [C]girded [G]on,
And his wild harp [D]slung be[G]hind him.
Land of [Em]song! said the [C]warrior [G]bard,
Though [C]all the world be[D]trays thee,
One [G]sword, at least, thy [C]rights shall [G]guard,
One faithful [D]harp shall [G]praise thee!

{section: Verse 2}
The [G]Minstrel fell! But the [C]foeman's [G]chain
Could not bring that [Em]proud soul [Am]un[D]der;
The [G]harp he loved ne'er [C]spoke a[G]gain,
For he tore its [D]chords a[G]sunder;
And [Em]said, No chains shall [C]sully [G]thee,
Thou [C]soul of love and [D]bravery!
Thy [G]songs were made for the [C]pure and [G]free,
They shall never [D]sound in [G]slavery!`,
    "Words: Thomas Moore (1779–1852), Irish Melodies, 1813; air: The Moreen. Original two verses only. Historical edition: https://omeka.qub.ac.uk/items/show/297 ; text: https://en.wikipedia.org/wiki/The_Minstrel_Boy",
  ],
  [
    "drink-to-me-only",
    "Drink to Me Only with Thine Eyes",
    "C",
    75,
    `{section: Verse 1}
[C]Drink to me [G]only [C]with thine [F]eyes,
And [C]I will [G]pledge with [C]mine;
Or leave a [G]kiss but [C]in the [F]cup,
And [C]I'll not [G]look for [C]wine.
The [G]thirst that [C]from the [F]soul doth [C]rise
Doth [Am]ask a [D]drink di[G]vine;
But [C]might I [G]of Jove's [C]nectar [F]sup,
I [C]would not [G]change for [C]thine.

{section: Verse 2}
I [C]sent thee [G]late a [C]rosy [F]wreath,
Not [C]so much [G]honouring [C]thee
As giving [G]it a [C]hope, that [F]there
It [C]could not [G]withered [C]be.
But [G]thou there[C]on didst [F]only [C]breathe,
And [Am]sent'st it [D]back to [G]me;
Since [C]when it [G]grows, and [C]smells, I [F]swear,
Not [C]of it[G]self, but [C]thee.`,
    "Words: Ben Jonson (1572–1637), Song to Celia, 1616. Traditional English air; no modern arrangement used. Both original stanzas. Text: https://rpo.library.utoronto.ca/content/song-celia ; historical musical sources: https://hcmc.uvic.ca/eol/cambridge/benjonson/music/music_edition_principles/",
  ],
  [
    "life-ocean-wave",
    "A Life on the Ocean Wave",
    "G",
    110,
    `{section: Verse 1}
A [G]life on the ocean wave,
A [D]home on the rolling [G]deep;
Where the scattered waters [C]rave,
And the [G]winds their [D]revels [G]keep!
Like an [C]eagle caged, I [G]pine
On this [D]dull, unchanging [G]shore:
O! [C]give me the flashing [G]brine,
The [D]spray and the tempest's [G]roar!

{section: Verse 2}
Once [G]more on the deck I stand,
Of my [D]own swift-gliding [G]craft:
Set sail! farewell to the [C]land!
The [G]gale follows [D]fair a[G]baft.
We [C]shoot through the sparkling [G]foam
Like an [D]ocean-bird set [G]free;
Like the [C]ocean-bird, our [G]home
We'll [D]find far out on the [G]sea.

{section: Verse 3}
The [G]land is no longer in view,
The [D]clouds have begun to [G]frown;
But with a stout vessel and [C]crew,
We'll [G]say, Let the [D]storm come [G]down!
And the [C]song of our hearts shall [G]be,
While the [D]winds and the waters [G]rave,
A [C]home on the rolling [G]sea!
A [D]life on the ocean [G]wave!`,
    "Words: Epes Sargent (1813–1880); music: Henry Russell (1812–1900), 1838. Three stanzas from Sargent's Songs of the Sea (1847), without modern additions. Text: https://rpo.library.utoronto.ca/content/life-ocean-wave",
  ],
  [
    "home-sweet-home",
    "Home! Sweet Home!",
    "C",
    75,
    `{section: Verse 1}
'Mid [C]pleasures and palaces [F]though we may [C]roam,
Be it ever so humble, there's [G]no place like [C]home!
A charm from the skies seems to [F]hallow us [C]there,
Which seek through the world, is ne'er [G]met with else[C]where.

{section: Chorus}
[C]Home! [G]Home! [C]Sweet, sweet [F]home!
There's [C]no place like home!
There's [G]no place like [C]home!

{section: Verse 2}
An [C]exile from home, splendor [F]dazzles in [C]vain,
Oh! Give me my lowly thatched [G]cottage a[C]gain!
The birds singing gaily that [F]came at my [C]call,
Give me them with the peace of mind, [G]dearer than [C]all.

{section: Chorus}
[C]Home! [G]Home! [C]Sweet, sweet [F]home!
There's [C]no place like home!
There's [G]no place like [C]home!`,
    "Words: John Howard Payne (1791–1852); music: Henry Rowley Bishop (1786–1855), 1823. Both verses and refrain from the 1856 sheet; punctuation and spelling normalized. Source: https://digitalcommons.conncoll.edu/sheetmusic/593/",
  ],
  [
    "o-come-faithful",
    "O Come, All Ye Faithful",
    "G",
    100,
    `{section: Verse 1}
O [G]come, all ye [D]faithful, [G]joyful and tri[D]umphant,
O [Em]come ye, O [D]come ye to [A7]Beth[D]lehem;
[G]Come and be[D]hold him, [G]born the King of [C]an[D]gels:

{section: Chorus}
O [G]come, let us a[D]dore him,
O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [G]him, [Em]Christ [D]the [G]Lord.

{section: Verse 2}
[G]Sing, choirs of [D]angels, [G]sing in exul[D]tation,
[Em]Sing, all ye [D]citizens of [A7]heaven a[D]bove!
[G]Glory to [D]God, [G]glory in the [C]high[D]est:

{section: Chorus}
O [G]come, let us a[D]dore him,
O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [G]him, [Em]Christ [D]the [G]Lord.

{section: Verse 3}
[G]Yea, Lord, we [D]greet thee, [G]born this happy [D]morning;
[Em]Jesus, to [D]thee be [A7]glory [D]given;
[G]Word of the [D]Father, [G]now in flesh ap[C]pear[D]ing:

{section: Chorus}
O [G]come, let us a[D]dore him,
O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [G]him, [Em]Christ [D]the [G]Lord.`,
    "Latin hymn Adeste Fideles, attributed to John Francis Wade (c. 1711–1786); English translation: Frederick Oakeley (1802–1880), 1841.",
  ],
  [
    "hark-herald",
    "Hark! The Herald Angels Sing",
    "G",
    100,
    `{section: Verse 1}
[G]Hark! the herald [D]angels [G]sing,
"[G]Glory [C]to the [G]new[D]born [G]King;
[G]Peace on earth, and [D]mercy [G]mild,
[G]God and [C]sinners [G]recon[D]ciled!"
[G]Joyful, all ye [C]nations [D]rise,
[G]Join the triumph [C]of the [D]skies;
[C]With th'angelic [Am]host pro[D]claim,
"[G]Christ is born in [C]Beth-le-[D]hem!"
[C]Hark! the herald [D]angels [G]sing,
"[C]Glory [D]to the [Em]newborn [D]King!"

{section: Verse 2}
[G]Christ, by highest [D]heav'n a[G]dored;
[G]Christ the [C]ever[G]lasting [D]Lord;
[G]Late in time be[D]hold him [G]come,
[G]Offspring [C]of a [G]Virgin's [D]womb.
[G]Veiled in flesh the [C]Godhead [D]see;
[G]Hail th'incarnate [C]Dei[D]ty,
[C]Pleased as man with [Am]man to [D]dwell,
[G]Jesus, our Em[C]man-u-[D]el.
[C]Hark! the herald [D]angels [G]sing,
"[C]Glory [D]to the [Em]newborn [D]King!"

{section: Verse 3}
[G]Hail the heav'n-born [D]Prince of [G]Peace!
[G]Hail the [C]Sun of [G]Right[D]eous[G]ness!
[G]Light and life to [D]all he [G]brings,
[G]Ris'n with [C]healing [G]in his [D]wings.
[G]Mild he lays his [C]glory [D]by,
[G]Born that man no [C]more may [D]die,
[C]Born to raise the [Am]sons of [D]earth,
[G]Born to give them [C]second [D]birth.
[C]Hark! the herald [D]angels [G]sing,
"[C]Glory [D]to the [Em]newborn [D]King!"`,
    "Words: Charles Wesley (1707–1788), 1739, altered by George Whitefield (1714–1770); music: Felix Mendelssohn (1809–1847), adapted by William H. Cummings (1831–1915), 1855.",
  ],
  [
    "away-manger",
    "Away in a Manger",
    "G",
    90,
    `{section: Verse 1}
A[G]way in a manger, no [C]crib for a [G]bed,
The little Lord Jesus laid [A7]down his sweet [D]head.
The [G]stars in the sky looked [C]down where he [G]lay,
The [C]little Lord [G]Jesus, a[D]sleep on the [G]hay.

{section: Verse 2}
The [G]cattle are lowing, the [C]baby a[G]wakes,
But little Lord Jesus, no [A7]crying he [D]makes;
I [G]love thee, Lord Jesus, look [C]down from the [G]sky
And [C]stay by my [G]cradle till [D]morning is [G]nigh.

{section: Verse 3}
Be [G]near me, Lord Jesus, I [C]ask thee to [G]stay
Close by me forever, and [A7]love me, I [D]pray;
Bless [G]all the dear children in [C]thy tender [G]care,
And [C]take us to [G]heaven, to [D]live with thee [G]there.`,
    "Words: anonymous, verses 1–2 first printed in Philadelphia, 1885; verse 3 attributed to John Thomas McFarland (1851–1913), c. 1904. Tune: Mueller, James R. Murray (1841–1905), 1887.",
  ],
  [
    "little-town",
    "O Little Town of Bethlehem",
    "G",
    80,
    `{section: Verse 1}
O [G]little town of [D]Beth-le[G]hem,
How [C]still we [G]see thee [D]lie!
A[G]bove thy deep and [D]dreamless [G]sleep
The [C]silent [G]stars [D]go [G]by;
Yet [Em]in thy dark streets [B7]shin[Em]eth
The [Am]ever[D]lasting [G]Light;
The [G]hopes and fears of [D]all the [G]years
Are [C]met in [G]thee [D]to[G]night.

{section: Verse 2}
For [G]Christ is born of [D]Ma[G]ry,
And [C]gathered [G]all a[D]bove,
While [G]mortals sleep, the [D]angels [G]keep
Their [C]watch of [G]won[D]d'ring [G]love.
O [Em]morning stars, to[B7]geth[Em]er
Pro[Am]claim the [D]holy [G]birth!
And [G]praises sing to [D]God the [G]King,
And [C]peace to [G]men [D]on [G]earth.

{section: Verse 3}
O [G]holy Child of [D]Beth-le[G]hem,
De[C]scend to [G]us, we [D]pray;
Cast [G]out our sin, and [D]enter [G]in,
Be [C]born in [G]us [D]to[G]day.
We [Em]hear the Christmas [B7]an[Em]gels
The [Am]great glad [D]tidings [G]tell;
O [G]come to us, a[D]bide with [G]us,
Our [C]Lord Em[G]man[D]u[G]el!`,
    "Words: Phillips Brooks (1835–1893), 1868; music: St. Louis, Lewis H. Redner (1831–1908), 1868. Verses 1, 2 and 4 of the original.",
  ],
  [
    "good-king-wenceslas",
    "Good King Wenceslas",
    "G",
    110,
    `{section: Verse 1}
[G]Good King Wenceslas looked [D]out
[G]On the feast of [D]Ste[G]phen,
[G]When the snow lay round a[D]bout,
[G]Deep and crisp and [D]e[G]ven;
[G]Brightly shone the moon that [D]night,
[G]Though the frost was [D]cru[G]el,
[Em]When a poor man [D]came in [G]sight,
[C]Gath'ring [D]winter [G]fuel.

{section: Verse 2}
[G]"Hither, page, and stand by [D]me,
[G]If thou know'st it, [D]tell[G]ing,
[G]Yonder peasant, who is [D]he?
[G]Where and what his [D]dwell[G]ing?"
[G]"Sire, he lives a good league [D]hence,
[G]Underneath the [D]moun[G]tain,
[Em]Right against the [D]forest [G]fence,
[C]By Saint [D]Agnes' [G]fountain."

{section: Verse 3}
[G]"Bring me flesh and bring me [D]wine,
[G]Bring me pine logs [D]hith[G]er,
[G]Thou and I will see him [D]dine,
[G]When we bear them [D]thith[G]er."
[G]Page and monarch forth they [D]went,
[G]Forth they went to[D]geth[G]er,
[Em]Through the rude wind's [D]wild la[G]ment
[C]And the [D]bitter [G]weather.`,
    "Words: John Mason Neale (1818–1866), 1853; tune: Tempus adest floridum, Piae Cantiones, 1582. First three of five verses.",
  ],
  [
    "gather-river",
    "Shall We Gather at the River",
    "D",
    90,
    `{section: Verse 1}
Shall we [D]gather at the river,
Where bright [G]angel feet have [D]trod,
With its crystal tide for[D]ever
Flowing [A7]by the throne of [D]God?

{section: Chorus}
Yes, we'll [D]gather at the river,
The [G]beautiful, the [D]beautiful [A7]river;
[D]Gather with the saints at the [G]river
That [D]flows by the [A7]throne of [D]God.

{section: Verse 2}
On the [D]margin of the river,
Washing [G]up its silver [D]spray,
We will walk and worship [D]ever,
All the [A7]happy golden [D]day.

{section: Chorus}
Yes, we'll [D]gather at the river,
The [G]beautiful, the [D]beautiful [A7]river;
[D]Gather with the saints at the [G]river
That [D]flows by the [A7]throne of [D]God.

{section: Verse 3}
Soon we'll [D]reach the shining river,
Soon our [G]pilgrimage will [D]cease;
Soon our happy hearts will [D]quiver
With the [A7]melody of [D]peace.`,
    "Words and music: Robert Lowry (1826–1899), 1864. Verses 1, 2 and 4 of the original.",
  ],
  [
    "what-a-friend",
    "What a Friend We Have in Jesus",
    "G",
    85,
    `{section: Verse 1}
What a [G]friend we have in [C]Je[G]sus,
All our sins and griefs to [D]bear!
What a [G]privilege to [C]car[G]ry
Every[G]thing to [D]God in [G]prayer!
O what [D]peace we often forfeit,
O what [G]needless pain we [D]bear,
All be[G]cause we do not [C]car[G]ry
Every[G]thing to [D]God in [G]prayer!

{section: Verse 2}
Have we [G]trials and temp[C]ta[G]tions?
Is there trouble any[D]where?
We should [G]never be dis[C]cour[G]aged;
Take it [G]to the [D]Lord in [G]prayer.
Can we [D]find a friend so faithful
Who will [G]all our sorrows [D]share?
Jesus [G]knows our every [C]weak[G]ness;
Take it [G]to the [D]Lord in [G]prayer.

{section: Verse 3}
Are we [G]weak and heavy [C]la[G]den,
Cumbered with a load of [D]care?
Precious [G]Savior, still our [C]ref[G]uge;
Take it [G]to the [D]Lord in [G]prayer.
Do thy [D]friends despise, forsake thee?
Take it [G]to the Lord in [D]prayer!
In his [G]arms he'll take and [C]shield [G]thee;
Thou wilt [G]find a [D]solace [G]there.`,
    "Words: Joseph M. Scriven (1819–1886), 1855; music: Converse, Charles C. Converse (1832–1918), 1868.",
  ],
  [
    "it-is-well",
    "It Is Well with My Soul",
    "C",
    70,
    `{section: Verse 1}
When [C]peace like a river at[F]tendeth my [C]way,
When sorrows like [Am]sea billows [D7]roll; [G]
What[C]ever my lot, thou hast [F]taught me to [C]say,
It is [F]well, it is [G]well with my [C]soul.

{section: Chorus}
It is [C]well with my [G]soul,
It is [G7]well, it is [C]well with my soul.

{section: Verse 2}
Though [C]Satan should buffet, though [F]trials should [C]come,
Let this blest as[Am]surance con[D7]trol, [G]
That [C]Christ has regarded my [F]helpless es[C]tate,
And hath [F]shed his own [G]blood for my [C]soul.

{section: Chorus}
It is [C]well with my [G]soul,
It is [G7]well, it is [C]well with my soul.

{section: Verse 3}
And, [C]Lord, haste the day when my [F]faith shall be [C]sight,
The clouds be rolled [Am]back as a [D7]scroll; [G]
The [C]trump shall resound, and the [F]Lord shall de[C]scend,
Even [F]so, it is [G]well with my [C]soul.

{section: Chorus}
It is [C]well with my [G]soul,
It is [G7]well, it is [C]well with my soul.`,
    "Words: Horatio G. Spafford (1828–1888), 1873; music: Ville du Havre, Philip P. Bliss (1838–1876), 1876. Verses 1, 2 and the last of the original.",
  ],
  [
    "battle-hymn",
    "Battle Hymn of the Republic",
    "G",
    100,
    `{section: Verse 1}
Mine [G]eyes have seen the glory of the coming of the Lord:
He is [C]trampling out the vintage where the [G]grapes of wrath are stored;
He hath loosed the fateful lightning of His [Em]terrible swift sword:
His [C]truth is [D]marching [G]on.

{section: Chorus}
[G]Glory, glory, hallelujah!
[C]Glory, glory, halle[G]lujah!
Glory, glory, halle[Em]lujah!
His [C]truth is [D]marching [G]on.

{section: Verse 2}
I have [G]seen Him in the watch-fires of a hundred circling camps,
They have [C]builded Him an altar in the [G]evening dews and damps;
I can read His righteous sentence by the [Em]dim and flaring lamps:
His [C]day is [D]marching [G]on.

{section: Chorus}
[G]Glory, glory, hallelujah!
[C]Glory, glory, halle[G]lujah!
Glory, glory, halle[Em]lujah!
His [C]day is [D]marching [G]on.

{section: Verse 3}
In the [G]beauty of the lilies Christ was born across the sea,
With a [C]glory in His bosom that trans[G]figures you and me:
As He died to make men holy, let us [Em]die to make men free,
While [C]God is [D]marching [G]on.

{section: Chorus}
[G]Glory, glory, hallelujah!
[C]Glory, glory, halle[G]lujah!
Glory, glory, halle[Em]lujah!
While [C]God is [D]marching [G]on.`,
    "Words: Julia Ward Howe (1819–1910), The Atlantic Monthly, 1862; tune: John Brown's Body, c. 1856. Verses 1, 2 and 5 of the original.",
  ],
  [
    "michael-row",
    "Michael, Row the Boat Ashore",
    "D",
    95,
    `{section: Chorus}
[D]Michael, row the [G]boat a[D]shore, Halle[Bm]lu[Em]jah!
[D]Michael, row the [A7]boat a[D]shore, Halle[A7]lu[D]jah!

{section: Verse 1}
[D]Sister, help to [G]trim the [D]sail, Halle[Bm]lu[Em]jah!
[D]Sister, help to [A7]trim the [D]sail, Halle[A7]lu[D]jah!

{section: Verse 2}
[D]Jordan stream is [G]wide and [D]deep, Halle[Bm]lu[Em]jah!
[D]Jesus stands on the [A7]other [D]side, Halle[A7]lu[D]jah!

{section: Verse 3}
[D]Michael's boat's a [G]gospel [D]boat, Halle[Bm]lu[Em]jah!
[D]Michael's boat's a [A7]gospel [D]boat, Halle[A7]lu[D]jah!

{section: Chorus}
[D]Michael, row the [G]boat a[D]shore, Halle[Bm]lu[Em]jah!
[D]Michael, row the [A7]boat a[D]shore, Halle[A7]lu[D]jah!`,
    "African American spiritual from the Sea Islands of South Carolina, first printed in Slave Songs of the United States, 1867. Spelling normalized from the 1867 text; not a later folk-revival arrangement.",
  ],
  [
    "simple-gifts",
    "Simple Gifts",
    "D",
    100,
    `{section: Verse}
'Tis the [D]gift to be simple, 'tis the gift to be free,
'Tis the gift to come down where we [A]ought to be,
And [D]when we find ourselves in the place just right,
'Twill be [A]in the valley of [A7]love and de[D]light.

{section: Refrain}
When true sim[D]plicity is [A]gained,
To bow and to bend we [A7]shan't be a[D]shamed,
To turn, turn will [G]be our de[D]light,
Till by [A7]turning, turning we come [D]round right.`,
    "Words and music: Joseph Brackett (1797–1882), Shaker song, 1848.",
  ],
  [
    "jeanie",
    "Jeanie with the Light Brown Hair",
    "D",
    75,
    `{section: Verse 1}
I [D]dream of Jeanie with the [G]light brown [D]hair,
Borne, like a [Bm]vapor, on the [E7]summer [A]air;
I [D]see her tripping where the [G]bright streams [D]play,
Happy as the [Bm]daisies that [A7]dance on her [D]way.
[A]Many were the wild notes her [D]merry voice would pour,
[E7]Many were the blithe birds that [A]warbled them [A7]o'er:
Oh! I [D]dream of Jeanie with the [G]light brown [D]hair,
Floating, like a [Bm]vapor, on the [A7]soft summer [D]air.

{section: Verse 2}
I [D]long for Jeanie with the [G]day-dawn [D]smile,
Radiant in [Bm]gladness, warm with [E7]winning [A]guile;
I [D]hear her melodies, like [G]joys gone [D]by,
Sighing round my [Bm]heart o'er the [A7]fond hopes that [D]die:
[A]Sighing like the night wind and [D]sobbing like the rain,
[E7]Wailing for the lost one that [A]comes not a[A7]gain:
Oh! I [D]long for Jeanie, and my [G]heart bows [D]low,
Never more to [Bm]find her where the [A7]bright waters [D]flow.`,
    "Words and music: Stephen Collins Foster (1826–1864), 1854. First two of three verses.",
  ],
  [
    "my-bonnie",
    "My Bonnie Lies over the Ocean",
    "C",
    100,
    `{section: Verse 1}
My [C]Bonnie lies over the [F]ocean,
My [C]Bonnie lies over the [D7]sea, [G]
My [C]Bonnie lies over the [F]ocean,
Oh, [F]bring back my [G]Bonnie to [C]me.

{section: Chorus}
[C]Bring back, [F]bring back,
Oh, [G]bring back my Bonnie to [C]me, to me;
[C]Bring back, [F]bring back,
Oh, [G]bring back my Bonnie to [C]me.

{section: Verse 2}
Last [C]night as I lay on my [F]pillow,
Last [C]night as I lay on my [D7]bed, [G]
Last [C]night as I lay on my [F]pillow,
I [F]dreamed that my [G]Bonnie was [C]dead.

{section: Verse 3}
Oh, [C]blow ye winds over the [F]ocean,
Oh, [C]blow ye winds over the [D7]sea, [G]
Oh, [C]blow ye winds over the [F]ocean,
And [F]bring back my [G]Bonnie to [C]me.

{section: Verse 4}
The [C]winds have blown over the [F]ocean,
The [C]winds have blown over the [D7]sea, [G]
The [C]winds have blown over the [F]ocean,
And [F]brought back my [G]Bonnie to [C]me.

{section: Chorus}
[C]Bring back, [F]bring back,
Oh, [G]bring back my Bonnie to [C]me, to me;
[C]Bring back, [F]bring back,
Oh, [G]bring back my Bonnie to [C]me.`,
    "Traditional Scottish song; first published as Bring Back My Bonnie to Me by H. J. Fuller (pseudonym), 1881.",
  ],
  [
    "skye-boat",
    "Skye Boat Song",
    "G",
    90,
    `{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward! the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.

{section: Verse 1}
[Em]Loud the winds howl, [Am]loud the waves roar,
[Em]Thunderclaps rend the [Am]air;
[Em]Baffled, our foes [Am]stand by the shore,
[Em]Follow they [D]will not [Em]dare.

{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward! the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.

{section: Verse 2}
[Em]Though the waves leap, [Am]soft shall ye sleep,
[Em]Ocean's a royal [Am]bed.
[Em]Rocked in the deep, [Am]Flora will keep
[Em]Watch by your [D]weary [Em]head.

{section: Verse 3}
[Em]Many's the lad [Am]fought on that day,
[Em]Well the claymore could [Am]wield,
[Em]When the night came, [Am]silently lay
[Em]Dead on Cul[D]loden's [Em]field.

{section: Verse 4}
[Em]Burned are our homes, [Am]exile and death
[Em]Scatter the loyal [Am]men;
[Em]Yet ere the sword [Am]cool in the sheath
[Em]Charlie will [D]come a[Em]gain.

{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward! the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.`,
    "Words: Sir Harold Boulton (1859–1935), 1884; air: traditional, collected by Anne Campbell MacLeod. Boulton's original words, not later adaptations.",
  ],
  [
    "parting-glass",
    "The Parting Glass",
    "G",
    70,
    `{section: Verse 1}
Of [G]all the money that [Em]e'er I [C]spent,
I [G]spent it in good [D]compa[G]ny,
And [G]all the harm that [Em]e'er I've [C]done,
A[G]las, it was to [D]none but [G]me;
And [Em]all I've done for [D]want of wit
To [Em]memory now I [D]can't re[Em]call;
So [G]fill to me the [Em]parting [C]glass,
Good [G]night and joy be [D]with you [G]all.

{section: Verse 2}
Of [G]all the comrades that [Em]e'er I [C]had,
They're [G]sorry for my [D]going a[G]way,
And [G]all the sweethearts that [Em]e'er I [C]had,
They'd [G]wish me one more [D]day to [G]stay;
But [Em]since it falls un[D]to my lot
That [Em]I should rise and [D]you should [Em]not,
I'll [G]gently rise and [Em]softly [C]call,
Good [G]night and joy be [D]with you [G]all.`,
    "Traditional Scottish and Irish parting song; text in broadsides from the 1770s, with lines dating to c. 1605.",
  ],
  [
    "whiskey-jar",
    "Whiskey in the Jar",
    "G",
    120,
    `{section: Verse 1}
As [G]I was going over the [Em]far famed Kerry mountains,
I [C]met with Captain Farrell and his [G]money he was counting;
I [G]first produced my pistol, and [Em]then produced my rapier,
Saying, [C]"Stand and deliver, for [G]you are a bold deceiver."

{section: Chorus}
Musha [D]ring dum a doo dum a da,
[G]Whack fol the daddy-o,
[C]Whack fol the daddy-o,
There's [G]whiskey [D]in the [G]jar.

{section: Verse 2}
I [G]counted out his money, and it [Em]made a pretty penny;
I [C]put it in my pocket and I [G]took it home to Jenny;
She [G]sighed and she swore that she [Em]never would deceive me,
But the [C]devil take the women, for they [G]never can be easy.

{section: Chorus}
Musha [D]ring dum a doo dum a da,
[G]Whack fol the daddy-o,
[C]Whack fol the daddy-o,
There's [G]whiskey [D]in the [G]jar.

{section: Verse 3}
I [G]went up to my chamber, all [Em]for to take a slumber,
I [C]dreamt of gold and jewels, and for [G]sure it was no wonder;
But [G]Jenny took my charges and she [Em]filled them up with water,
Then [C]sent for Captain Farrell to be [G]ready for the slaughter.

{section: Chorus}
Musha [D]ring dum a doo dum a da,
[G]Whack fol the daddy-o,
[C]Whack fol the daddy-o,
There's [G]whiskey [D]in the [G]jar.`,
    "Traditional Irish ballad; versions printed in broadsides from the 19th century. Not a transcription of any modern recording.",
  ],
  [
    "annie-laurie",
    "Annie Laurie",
    "D",
    70,
    `{section: Verse 1}
Max[D]welton braes are [G]bon[D]nie,
Where early fa's the [A]dew,
And it's [D]there that Annie [G]Lau[D]rie
Gave [A7]me her promise [D]true;
Gave [A]me her promise [D]true,
Which [A]ne'er forgot will [D]be,
And for [G]bonnie Annie [D]Laurie
I'd [A7]lay me doon and [D]dee.

{section: Verse 2}
Her [D]brow is like the [G]snaw[D]-drift,
Her neck is like the [A]swan,
Her [D]face it is the [G]fair[D]est
That [A7]e'er the sun shone [D]on;
That [A]e'er the sun shone [D]on,
And [A]dark blue is her [D]ee,
And for [G]bonnie Annie [D]Laurie
I'd [A7]lay me doon and [D]dee.`,
    "Words: William Douglas (c. 1682–1748), adapted by Lady John Scott (1810–1900); music: Lady John Scott, 1838.",
  ],
  [
    "down-valley",
    "Down in the Valley",
    "G",
    95,
    `{section: Verse 1}
Down in the [G]valley, the valley so [D]low,
Hang your head over, hear the wind [G]blow.
Hear the wind blow, dear, hear the wind [D]blow;
Hang your head over, hear the wind [G]blow.

{section: Verse 2}
Roses love [G]sunshine, violets love [D]dew,
Angels in heaven know I love [G]you.
Know I love you, dear, know I love [D]you,
Angels in heaven know I love [G]you.

{section: Verse 3}
Write me a [G]letter, send it by [D]mail,
Send it in care of Birmingham [G]jail.
Birmingham jail, love, Birmingham [D]jail,
Send it in care of Birmingham [G]jail.`,
    "Traditional American folk song (Birmingham Jail), collected in Kentucky and the Appalachians in the early 20th century.",
  ],
  [
    "mary-lamb",
    "Mary Had a Little Lamb",
    "C",
    110,
    `{section: Verse 1}
[C]Mary had a little lamb,
[G]little lamb, [C]little lamb,
[C]Mary had a little lamb,
Its [G]fleece was white as [C]snow.

{section: Verse 2}
[C]Everywhere that Mary went,
[G]Mary went, [C]Mary went,
[C]Everywhere that Mary went
The [G]lamb was sure to [C]go.

{section: Verse 3}
[C]It followed her to school one day,
[G]school one day, [C]school one day,
[C]It followed her to school one day,
Which [G]was against the [C]rule.

{section: Verse 4}
[C]It made the children laugh and play,
[G]laugh and play, [C]laugh and play,
[C]It made the children laugh and play
To [G]see a lamb at [C]school.`,
    "Words: Sarah Josepha Hale (1788–1879), 1830; sung version set by Lowell Mason (1792–1872).",
  ],
  [
    "hush-baby",
    "Hush, Little Baby",
    "G",
    80,
    `{section: Verse}
[G]Hush, little baby, don't say a [D]word,
Mama's gonna buy you a mocking[G]bird.
And if that mockingbird won't [D]sing,
Mama's gonna buy you a diamond [G]ring.
And if that diamond ring turns [D]brass,
Mama's gonna buy you a looking [G]glass.
And if that looking glass gets [D]broke,
Mama's gonna buy you a billy [G]goat.
And if that billy goat won't [D]pull,
Mama's gonna buy you a cart and [G]bull.
And if that cart and bull turn [D]over,
Mama's gonna buy you a dog named [G]Rover.
And if that dog named Rover won't [D]bark,
Mama's gonna buy you a horse and [G]cart.
And if that horse and cart fall [D]down,
You'll still be the sweetest little baby in [G]town.`,
    "Traditional lullaby from the southern United States, 19th century.",
  ],
];
export const EXTRA_TRADITIONAL: Song[] = DATA.map(
  ([id, title, key, bpm, body, note]) => ({
    id,
    title,
    key,
    bpm,
    body,
    note:
      note +
      " Simple practice arrangement; lyric selection, not a modern recording transcription.",
    artist: "Traditional · Public domain",
    capo: 0,
    favorite: false,
    kind: "traditional",
  }),
);
