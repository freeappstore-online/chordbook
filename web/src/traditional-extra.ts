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
[Em]Sing, all ye [D]citizens of [A7]heav'n a[D]bove!
[G]Glory to [D]God, all [G]glory in the [C]high[D]est:

{section: Chorus}
O [G]come, let us a[D]dore him,
O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [G]him, [Em]Christ [D]the [G]Lord.

{section: Verse 3}
[G]Yea, Lord, we [D]greet thee, [G]born this happy [D]morning;
[Em]Jesus, to [D]thee be all [A7]glory [D]giv'n;
[G]Word of the [D]Father, [G]now in flesh ap[C]pear[D]ing:

{section: Chorus}
O [G]come, let us a[D]dore him,
O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [G]him, [Em]Christ [D]the [G]Lord.`,
    "Latin hymn Adeste Fideles, attributed to John Francis Wade (c. 1711–1786), c. 1743; English translation: Frederick Oakeley (1802–1880), 1841, first printed in this form in F. H. Murray's A Hymnal for Use in the English Church, 1852. Verses 1, 3 and 4 of the four-verse translation. Source: https://hymnary.org/text/o_come_all_ye_faithful_joyful_and_triump",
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
    "Words: Charles Wesley (1707–1788), Hymns and Sacred Poems, 1739, altered by George Whitefield (1714–1770), 1753, and later editors; the three verses of the standard version (Hymns Ancient and Modern, 1861). Music: Felix Mendelssohn (1809–1847), Festgesang, 1840, adapted by William H. Cummings (1831–1915), 1855. Source: https://en.wikipedia.org/wiki/Hark!_The_Herald_Angels_Sing ; https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Hark!_the_Herald_Angels_Sing",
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
    "Words: anonymous; verses 1–2 first printed in The Christian Cynosure, 1882, as \"Luther's Cradle Song\"; verse 3 first printed in Charles H. Gabriel's Vineyard Songs, 1892 (the later attribution to John T. McFarland is doubtful). Tune: Mueller, James R. Murray (1841–1905), 1887. Source: https://en.wikipedia.org/wiki/Away_in_a_Manger ; https://hymnary.org/text/away_in_a_manger_no_crib_for_a_bed",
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
    "Words: Phillips Brooks (1835–1893), 1868; music: St. Louis, Lewis H. Redner (1831–1908), 1868. Verses 1, 2 and 5 of the original five (1, 2 and 4 of the usual four-verse text). Source: https://hymnary.org/text/o_little_town_of_bethlehem",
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
    "Words: John Mason Neale (1818–1866), 1853; tune: Tempus adest floridum, Piae Cantiones, 1582. First three of five verses, from Neale and Helmore's Carols for Christmas-tide, 1853. Source: https://en.wikisource.org/wiki/Carols_for_Christmas-tide/Good_King_Wenceslas ; https://en.wikisource.org/wiki/Good_King_Wenceslas_(1904)",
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
    "Words and music: Robert Lowry (1826–1899), written 1864, first published in Happy Voices, 1865. Verses 1, 2 and 5 of the original five (1, 2 and 4 of the usual four-verse text). Source: https://hymnary.org/text/shall_we_gather_at_the_river",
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
    "Words: Joseph M. Scriven (1819–1886), written 1855, first published anonymously in Social Hymns, Original and Selected, 1865; music: Converse (Erie), Charles C. Converse (1832–1918), 1868. All three verses of the usual text. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/What_a_Friend_We_Have_in_Jesus",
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
That [C]Christ hath regarded my [F]helpless es[C]tate,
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
    'Words: Horatio G. Spafford (1828–1888), written 1873; music: Ville du Havre, Philip P. Bliss (1838–1876); both first published in Gospel Hymns No. 2, 1876. Verses 1, 2 and the last, with the later standard closing line "Even so, it is well with my soul". Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers\'_Song_Book/When_Peace_Like_a_River ; https://en.wikipedia.org/wiki/It_Is_Well_with_My_Soul ; https://hymnary.org/text/when_peace_like_a_river_attendeth_my_way',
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
    "Words: Julia Ward Howe (1819–1910), The Atlantic Monthly, February 1862; tune: John Brown's Body, from the camp-meeting song Say, Brothers, Will You Meet Us (c. 1856, attributed to William Steffe). Verses 1, 2 and 5 of the five published verses; the Glory, hallelujah refrain comes from the John Brown song, not Howe's printed text. Source: https://en.wikisource.org/wiki/The_Atlantic_Monthly/Battle_Hymn_of_the_Republic",
  ],
  [
    "michael-row",
    "Michael, Row the Boat Ashore",
    "D",
    95,
    `{section: Chorus}
[D]Michael, row the [G]boat a[D]shore, Halle[Bm]lu[Em]jah!
[D]Michael boat a [A7]gospel [D]boat, Halle[A7]lu[D]jah!

{section: Verse 1}
[D]Brother, lend a [G]helping [D]hand, Halle[Bm]lu[Em]jah!
[D]Sister, help for [A7]trim that [D]boat, Halle[A7]lu[D]jah!

{section: Verse 2}
[D]Jordan stream is [G]wide and [D]deep, Halle[Bm]lu[Em]jah!
[D]Jesus stand on the [A7]other [D]side, Halle[A7]lu[D]jah!

{section: Verse 3}
[D]Michael boat a [G]music [D]boat, Halle[Bm]lu[Em]jah!
[D]Gabriel blow the [A7]trumpet [D]horn, Halle[A7]lu[D]jah!

{section: Chorus}
[D]Michael, row the [G]boat a[D]shore, Halle[Bm]lu[Em]jah!
[D]Michael boat a [A7]gospel [D]boat, Halle[A7]lu[D]jah!`,
    "African American spiritual from the Port Royal (Sea) Islands of South Carolina, noted by Charles P. Ware; No. 31 in Slave Songs of the United States (Allen, Ware and Garrison), 1867. Lines 1–2, 6–7 and 10–13 of the 1867 text, spelling normalized; not a later folk-revival arrangement. Source: https://docsouth.unc.edu/church/allen/allen.html",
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
Till by [A7]turning, turning we come [D]'round right.`,
    "Words and music attributed to Elder Joseph Brackett (1797–1882), Shaker dancing song, 1848 (first known reference October 1848). Complete text. Source: https://en.wikipedia.org/wiki/Simple_Gifts",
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
    "Words and music: Stephen Collins Foster (1826–1864), published by Firth, Pond & Co., New York, 1854. First two of three verses. Source: https://en.wikipedia.org/wiki/Jeanie_with_the_Light_Brown_Hair ; https://archive.org/download/imslp-with-the-light-brown-hair-foster-stephen/PMLP221516-JeamIe_with_the_Light_Brown_Hair_djvu.txt",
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
Oh, [C]blow ye winds over the [F]ocean,
Oh, [C]blow ye winds over the [D7]sea, [G]
Oh, [C]blow ye winds over the [F]ocean,
And [F]bring back my [G]Bonnie to [C]me.

{section: Verse 3}
Last [C]night as I lay on my [F]pillow,
Last [C]night as I lay on my [D7]bed, [G]
Last [C]night as I lay on my [F]pillow,
I [F]dreamt that my [G]Bonnie was [C]dead.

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
    "Traditional Scottish song; first published as sheet music, Bring Back My Bonnie to Me, by Charles E. Pratt under the pseudonyms H. J. Fuller and J. T. Wood, 1881. Common traditional text, four verses. Source: https://en.wikipedia.org/wiki/My_Bonnie_Lies_over_the_Ocean",
  ],
  [
    "skye-boat",
    "Skye Boat Song",
    "G",
    90,
    `{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward, the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.

{section: Verse 1}
[Em]Loud the winds howl, [Am]loud the waves roar,
[Em]Thunderclaps rend the [Am]air;
[Em]Baffled, our foes [Am]stand by the shore,
[Em]Follow they [D]will not [Em]dare.

{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward, the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.

{section: Verse 2}
[Em]Many's the lad [Am]fought on that day,
[Em]Well the claymore could [Am]wield,
[Em]When the night came, [Am]silently lay
[Em]Dead in Cul[D]loden's [Em]field.

{section: Verse 3}
[Em]Though the waves leap, [Am]soft shall ye sleep,
[Em]Ocean's a royal [Am]bed.
[Em]Rock'd in the deep [Am]Flora will keep
[Em]Watch o'er your [D]weary [Em]head.

{section: Verse 4}
[Em]Burned are our homes, [Am]exile and death,
[Em]Scattered the loyal [Am]men.
[Em]Yet ere the sword [Am]cool in the sheath,
[Em]Charlie will [D]come a[Em]gain.

{section: Chorus}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward, the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.`,
    "Words: Sir Harold Boulton (1859–1935); air: traditional Highland rowing measure collected by Anne Campbell MacLeod (1855–1921) in the 1870s; first published in Songs of the North, London, 1884. Boulton's complete text. Source: https://en.wikisource.org/wiki/The_Skye_Boat_Song",
  ],
  [
    "parting-glass",
    "The Parting Glass",
    "G",
    70,
    `{section: Verse 1}
[G]All the money that [Em]e'er I [C]had,
I [G]spent it in good [D]compa[G]ny,
And [G]all the harm ever [Em]I [C]done,
A[G]las! it was to [D]none but [G]me,
And [Em]all I have done for the [D]want of wit
To [Em]memory now I [D]can't re[Em]call,
So [G]fill to me the [Em]parting [C]glass,
Good [G]night and joy be [D]with you [G]all.

{section: Verse 2}
[G]All the comrades that [Em]e'er I [C]had,
They're [G]sorry for my [D]going a[G]way,
[G]All the sweethearts [Em]e'er I [C]had,
They'd [G]wish me one day [D]more to [G]stay,
But [Em]since it came un[D]to my lot
That [Em]I should rise and [D]you should [Em]not,
I [G]gently rise and [Em]with a [C]smile,
Good [G]night and joy be [D]with you [G]all.

{section: Verse 3}
If [G]I had money e[Em]nough to [C]spend,
And [G]leisure time to [D]sit a[G]while,
There's [G]a fair maid in [Em]this [C]town
That [G]sorely has my [D]heart be[G]guiled,
Her [Em]rosy cheeks and [D]ruby lips,
I [Em]own she has my [D]heart en[Em]thralled;
Then [G]fill to me the [Em]parting [C]glass,
Good [G]night and joy be [D]with you [G]all.`,
    "Traditional; anonymous Irish broadside text, A New Song caled the Parting Glass, printed by W. Birmingham, Dublin, c. 1842–1855, derived from a Glasgow chapbook text Good night and joy be with you all (Thomas Duncan, c. 1815–1822). First three of four verses, spelling lightly normalized. Not the modern revival text. Source: https://justanothertune.com/html/partingglass.html",
  ],
  [
    "whiskey-jar",
    "Whiskey in the Jar",
    "G",
    120,
    `{section: Verse 1}
As [G]I was a walking over [Em]Wicklow mountain,
I [C]met with Colonel Powers, and his [G]money he was counting,
I [G]pulled out my sword, and [Em]likewise my rapier,
Saying, [C]stand and deliver, for [G]I'm a bold de[D]ceiver.

{section: Chorus}
Mush a [D]ring a do a da, fal lal [G]da do da addy,
Mush a [C]ring a do a da, there's [G]whisky [D]in the [G]jar.

{section: Verse 2}
It's [G]when I got the money it [Em]was a pretty penny,
I [C]put it in my pocket, and I [G]took it home to Molly;
She [G]said, my dearest Pat, I [Em]never will deceive you,
But the [C]devil's in the women, they [G]never can be [D]easy.

{section: Chorus}
Mush a [D]ring a do a da, fal lal [G]da do da addy,
Mush a [C]ring a do a da, there's [G]whisky [D]in the [G]jar.

{section: Verse 3}
I [G]went to Molly's chamber, you'll [Em]think it little wonder,
I [C]laid my head upon her bed for [G]to get a slumber;
But [G]as I lay sleeping, I [Em]knew not of the matter,
She un[C]loaded my two pistols, and [G]filled them full of [D]water.

{section: Chorus}
Mush a [D]ring a do a da, fal lal [G]da do da addy,
Mush a [C]ring a do a da, there's [G]whisky [D]in the [G]jar.

{section: Verse 4}
And [G]as I lay sleeping, I [Em]dreamed of my pretty Molly,
I [C]saw Colonel Powers, and four [G]stout able fellows,
I [G]flew to my pistols, but I [Em]found I was mistaken,
Out [C]flashed the water, and a [G]prisoner I was [D]taken.

{section: Chorus}
Mush a [D]ring a do a da, fal lal [G]da do da addy,
Mush a [C]ring a do a da, there's [G]whisky [D]in the [G]jar.`,
    "Traditional Irish ballad; anonymous broadside There's Whisky in the Jar, printed by the Poet's Box, 80 London Street, Glasgow, 16 December 1871 (printed there also c. 1850). Verses 2–5 of eight. Not the modern revival text. Source: https://web.archive.org/web/2015/http://digital.nls.uk/broadsides/broadside.cfm/id/15111/transcript/1",
  ],
  [
    "annie-laurie",
    "Annie Laurie",
    "D",
    70,
    `{section: Verse 1}
Max[D]welton's braes are [G]bon[D]nie,
Where early fa's the [A]dew,
'Twas [D]there that Annie [G]Lau[D]rie
Gi'ed [A7]me her promise [D]true.
Gi'ed [A]me her promise [D]true,
Which [A]ne'er forgot will [D]be,
And for [G]bonnie Annie [D]Laurie
I'd [A7]lay me down and [D]dee.

{section: Verse 2}
Her [D]brow is like the [G]snaw[D]-drift,
Her neck is like the [A]swan,
Her [D]face it is the [G]fair[D]est
That [A7]e'er the sun shone [D]on.
That [A]e'er the sun shone [D]on,
And [A]dark blue is her [D]e'e,
And for [G]bonnie Annie [D]Laurie
I'd [A7]lay me down and [D]dee.`,
    "Words: attributed to William Douglas of Fingland (1672 – c. 1760), revised by Lady John Scott (Alicia Ann Spottiswoode, 1810–1900), who also composed the tune, c. 1834–35; text from the earliest known printing of her version (James Lindsay, Glasgow). First two of three verses. Source: https://en.wikipedia.org/wiki/Annie_Laurie",
  ],
  [
    "down-valley",
    "Down in the Valley",
    "G",
    95,
    `{section: Verse 1}
Down in the [G]valley, valley so [D]low,
Late in the evening, hear the train [G]blow;
The train, love, hear the train [D]blow;
Late in the evening, hear the train [G]blow.

{section: Verse 2}
Go build me a [G]mansion, build it so [D]high,
So I can see my true love go [G]by,
See her go by, love, see her go [D]by,
So I can see my true love go [G]by.

{section: Verse 3}
Go write me a [G]letter, send it by [D]mail;
Bake it and stamp it to the Birmingham [G]jail,
Birmingham jail, love, to the Birmingham [D]jail,
Bake it and stamp it to the Birmingham [G]jail.

{section: Verse 4}
Roses are [G]red, love, violets are [D]blue;
God and his angels know I love [G]you,
Know I love you, know I love [D]you,
God and his angels know I love [G]you.`,
    "Traditional American folk song; text collected from Frank Jones, West Plains High School, Missouri, 1909–10, communicated by H. M. Belden (1865–1954) and printed by G. L. Kittredge (1860–1941) in Ballads and Songs, Journal of American Folk-Lore 30 (1917), pp. 346–347. Complete text as printed (Bake as printed). Source: https://archive.org/download/sim_journal-of-american-folklore_july-september-1917_30_117/sim_journal-of-american-folklore_july-september-1917_30_117_djvu.txt",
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
[C]And everywhere that Mary went,
[G]Mary went, [C]Mary went,
[C]Everywhere that Mary went
The [G]lamb was sure to [C]go.

{section: Verse 3}
[C]He followed her to school one day,
[G]school one day, [C]school one day,
[C]He followed her to school one day,
That [G]was against the [C]rule.

{section: Verse 4}
[C]It made the children laugh and play,
[G]laugh and play, [C]laugh and play,
[C]It made the children laugh and play
To [G]see a lamb at [C]school.`,
    "Words: Sarah Josepha Hale (1788–1879), Mary's Lamb, in Poems for Our Children, Boston, 1830; first stanza of three, sung with the repeated-phrase form to the traditional Merrily We Roll Along tune (Lowell Mason's 1831 setting is no longer sung). Source: https://archive.org/download/poemsforourchild00hale/poemsforourchild00hale_djvu.txt ; https://en.wikipedia.org/wiki/Mary_Had_a_Little_Lamb",
  ],
  [
    "la-donna-mobile",
    "La donna è mobile (Rigoletto)",
    "G",
    138,
    `{section: Verse 1}
[G]La donna è mobile
qual piuma al [D7]vento,
muta d'ac[D7]cento
e di pen[G]siero.
[G]Sempre un amabile,
leggiadro [D7]viso,
in pianto o in [D7]riso,
è menzo[G]gnero.

{section: Refrain}
La donna è [C]mobil'
qual piuma al [G]vento,
muta d'ac[D7]cento
e di pen[G]sier'!

{section: Verse 2}
[G]È sempre misero
chi a lei s'af[D7]fida,
chi le con[D7]fida
mal cauto il [G]cuore!
[G]Pur mai non sentesi
felice ap[D7]pieno
chi su quel [D7]seno
non liba a[G]more!

{section: Refrain}
La donna è [C]mobil'
qual piuma al [G]vento,
muta d'ac[D7]cento
e di pen[G]sier'!`,
    "Words: Francesco Maria Piave (1810–1876), libretto of Rigoletto, 1851; music: Giuseppe Verdi (1813–1901), 1851. Both stanzas with refrain, original Italian. Source: https://en.wikipedia.org/wiki/La_donna_%C3%A8_mobile",
  ],
  [
    "libiamo",
    "Libiamo ne' lieti calici (La traviata)",
    "G",
    120,
    `{section: Verse 1}
[G]Libiamo, libiamo ne' lieti [D7]calici
che la bellezza in[G]fiora;
e la fuggevol, fuggevol [C]ora
s'inebrii a [D7]voluttà.
[G]Libiam ne' dolci fremiti
che suscita l'a[D7]more,
poiché quell'occhio al core onni[G]potente va.
Libiamo, amore, amor fra i [D7]calici
più caldi baci a[G]vrà.

{section: Chorus}
Ah, libiam, amor fra' [D7]calici
più caldi baci a[G]vrà.

{section: Verse 2}
[G]Tra voi, tra voi saprò di[D7]videre
il tempo mio gio[G]condo;
tutto è follia, follia nel [C]mondo
ciò che non è pia[D7]cer.
[G]Godiam, fugace e rapido
è il gaudio dell'a[D7]more;
è un fior che nasce e [G]muore,
né più si può go[D7]der.
[G]Godiam, c'invita, c'invita un [D7]fervido
accento lusin[G]ghier.

{section: Chorus}
Ah, godiamo, la tazza, la tazza e il [D7]cantico,
la notte abbella e il [G]riso;
in questo, in questo para[C]diso
ne [D7]scopra il nuovo [G]dì.`,
    "Words: Francesco Maria Piave (1810–1876), libretto of La traviata, 1853; music: Giuseppe Verdi (1813–1901), 1853. Brindisi, Act 1: Alfredo's and Violetta's stanzas with the chorus replies (lyric selection), original Italian. Source: https://en.wikipedia.org/wiki/Libiamo_ne%27_lieti_calici",
  ],
  [
    "habanera",
    "Habanera: L'amour est un oiseau rebelle (Carmen)",
    "Dm",
    72,
    `{section: Verse 1}
[Dm]L'amour est un oiseau rebelle
Que nul ne peut appri[A7]voiser,
Et c'est bien en vain qu'on l'ap[A7]pelle,
S'il lui convient de re[Dm]fuser;
[Dm]Rien n'y fait, menace ou prière,
L'un parle bien, l'autre se [A7]tait;
Et c'est l'autre que je pré[A7]fère,
Il n'a rien dit, mais il me [Dm]plaît.

{section: Refrain}
L'a[D]mour est enfant de bohème,
Il n'a jamais, jamais connu de [A7]loi,
Si tu ne m'aimes pas, je t'aime,
Si je t'aime, prends garde à [D]toi!
Si tu ne m'aimes pas,
Si tu ne m'aimes pas, je t'[A7]aime!
Mais si je t'aime, si je t'aime,
Prends garde à [D]toi!

{section: Verse 2}
[Dm]L'oiseau que tu croyais surprendre
Battit de l'aile et s'en[A7]vola,
L'amour est loin, tu peux l'at[A7]tendre;
Tu ne l'attends plus, il est [Dm]là!
[Dm]Tout autour de toi, vite, vite,
Il vient, s'en va, puis il re[A7]vient;
Tu crois le tenir, il t'é[A7]vite;
Tu crois l'éviter, il te [Dm]tient!

{section: Refrain}
L'a[D]mour est enfant de bohème,
Il n'a jamais, jamais connu de [A7]loi,
Si tu ne m'aimes pas, je t'aime,
Si je t'aime, prends garde à [D]toi!
Si tu ne m'aimes pas,
Si tu ne m'aimes pas, je t'[A7]aime!
Mais si je t'aime, si je t'aime,
Prends garde à [D]toi!`,
    "Words: Georges Bizet (1838–1875), for Carmen, libretto by Henri Meilhac (1830–1897) and Ludovic Halévy (1834–1908), 1875; music: Georges Bizet, after Sebastián Iradier's El Arreglito (1863). Both verses and refrain, original French; recitative and chorus echoes omitted. Source: https://en.wikipedia.org/wiki/Habanera_(aria)",
  ],
  [
    "toreador",
    "Votre toast, je peux vous le rendre (Toreador Song)",
    "Dm",
    108,
    `{section: Verse 1}
[Dm]Votre toast, je peux vous le rendre,
Señors, señors car avec les sol[A7]dats
oui, les toréros, peuvent s'en[Dm]tendre;
Pour plaisirs, pour plaisirs,
ils ont les com[A7]bats!
[Dm]Le cirque est plein, c'est jour de fête!
Le cirque est plein du haut en [A7]bas;
Les spectateurs, perdant la [Dm]tête,
Les spectateurs s'interpellent
À grand fra[A7]cas!
[F]Apostrophes, cris et tapage
Poussés jusques à la fu[C]reur!
Car c'est la fête du cou[A7]rage!
C'est la fête des gens de [Dm]cœur!
Allons! en [A7]garde!
Allons! allons! Ah!

{section: Refrain}
To[D]réador, en garde! Toréa[A7]dor!
Toréa[D]dor!
Et songe bien, oui,
songe en com[G]battant
Qu'un œil noir te re[D]garde,
Et que l'amour t'at[A7]tend,
Toréador, l'amour, l'amour t'at[D]tend!

{section: Verse 2}
[Dm]Tout d'un coup, on fait silence,
On fait silence... ah! que se passe-t-[A7]il?
Plus de cris, c'est l'instant!
Plus de cris, c'est l'in[Dm]stant!
Le taureau s'élance
en bondissant hors du to[A7]ril!
[Dm]Il s'élance! Il entre, il frappe!...
un cheval roule,
entraînant un pica[A7]dor,
"Ah! Bravo! Toro!" hurle la [Dm]foule,
le taureau va... il vient...
il vient et frappe en[A7]core!
[F]En secouant ses banderilles,
plein de fureur, il [C]court!
Le cirque est plein de [A7]sang!
On se sauve... on franchit les [Dm]grilles!
C'est ton tour mainte[A7]nant!
Allons! en garde! allons! allons! Ah!

{section: Refrain}
To[D]réador, en garde! Toréa[A7]dor!
Toréa[D]dor!
Et songe bien, oui,
Et songe en com[G]battant
Qu'un œil noir te re[D]garde,
Et que l'amour t'at[A7]tend,
Toréador, l'amour, l'amour t'at[D]tend!`,
    "Words: Henri Meilhac (1830–1897) and Ludovic Halévy (1834–1908), libretto of Carmen, 1875; music: Georges Bizet (1838–1875), 1875. Escamillo's couplets, Act 2: both verses and refrain, original French. Source: https://en.wikipedia.org/wiki/Toreador_Song",
  ],
  [
    "brahms-wiegenlied",
    "Guten Abend, gut' Nacht (Brahms' Wiegenlied)",
    "G",
    66,
    `{section: Verse 1}
Guten [G]Abend, gut' Nacht,
mit Rosen be[D7]dacht,
mit Näglein be[D7]steckt,
schlupf unter die [G]Deck':
Morgen [C]früh, wenn Gott [G]will,
wirst du [D7]wieder ge[G]weckt.

{section: Verse 2}
Guten [G]Abend, gut' Nacht,
von Englein be[D7]wacht,
die zeigen im [D7]Traum
dir Christkindleins [G]Baum.
Schlaf nun [C]selig und [G]süß,
schau im [D7]Traum 's Para[G]dies.`,
    "Words: verse 1 from Des Knaben Wunderhorn, ed. Achim von Arnim (1781–1831) and Clemens Brentano (1778–1842), 1808; verse 2 by Georg Scherer (1824–1909), 1849; music: Johannes Brahms (1833–1897), Wiegenlied Op. 49 No. 4, 1868. Both verses as usually sung. Source: https://de.wikipedia.org/wiki/Guten_Abend,_gut%E2%80%99_Nacht",
  ],
  [
    "standchen-schubert",
    "Ständchen: Leise flehen meine Lieder (Schubert)",
    "Am",
    66,
    `{section: Verse 1}
[Am]Leise flehen meine [E7]Lieder
Durch die Nacht zu [Am]Dir;
In den stillen Hain her[E7]nieder,
Liebchen, komm' zu [Am]mir!
[C]Flüsternd schlanke Wipfel [G7]rauschen
In des Mondes [C]Licht;
Des Ver[Dm]räthers feindlich [Am]Lauschen
Fürchte, [E7]Holde, [Am]nicht.

{section: Verse 2}
[Am]Hörst die Nachtigallen [E7]schlagen?
Ach! sie flehen [Am]Dich,
Mit der Töne süßen [E7]Klagen
Flehen sie für [Am]mich.
[C]Sie verstehn des Busens [G7]Sehnen,
Kennen Liebes[C]schmerz,
Rühren [Dm]mit den Silber[Am]tönen
Jedes [E7]weiche [Am]Herz.

{section: Verse 3}
[A]Laß auch Dir die Brust be[E7]wegen,
Liebchen, höre [A]mich!
Bebend harr' ich Dir ent[D]gegen;
Komm', be[E7]glücke [A]mich!`,
    "Words: Ludwig Rellstab (1799–1860), Gedichte, 1827; music: Franz Schubert (1797–1828), Schwanengesang D 957 No. 4, composed 1828, published 1829. All five stanzas, grouped as Schubert sets them. Source: https://www.lieder.net/lieder/get_text.html?TextId=13393",
  ],
  [
    "heidenroslein",
    "Heidenröslein",
    "G",
    96,
    `{section: Verse 1}
Sah ein [G]Knab' ein Röslein [D7]stehn,
[G]Röslein auf der [D]Heiden,
War so [G]jung und morgen[D]schön,
Lief er [G]schnell es nah zu [D]sehn,
Sah's mit [A7]vielen [D]Freuden.
[G]Röslein, Röslein, [C]Röslein [G]rot,
Röslein [D7]auf der [G]Heiden.

{section: Verse 2}
Knabe [G]sprach: ich breche [D7]dich,
[G]Röslein auf der [D]Heiden!
Röslein [G]sprach: ich steche [D]dich,
Daß du [G]ewig denkst an [D]mich,
Und ich [A7]will's nicht [D]leiden.
[G]Röslein, Röslein, [C]Röslein [G]rot,
Röslein [D7]auf der [G]Heiden.

{section: Verse 3}
Und der [G]wilde Knabe [D7]brach
's [G]Röslein auf der [D]Heiden;
Röslein [G]wehrte sich und [D]stach,
Half ihr [G]doch kein Weh und [D]Ach,
Mußte [A7]es eben [D]leiden.
[G]Röslein, Röslein, [C]Röslein [G]rot,
Röslein [D7]auf der [G]Heiden.`,
    "Words: Johann Wolfgang von Goethe (1749–1832), written c. 1771, text as printed in Goethe's Schriften vol. 8, 1789; music: Heinrich Werner (1800–1833), 1829 (also set by Franz Schubert, 1815). All three stanzas; spelling lightly modernised (rot for roth). Source: https://de.wikisource.org/wiki/Heidenr%C3%B6slein",
  ],
  [
    "ave-maria",
    "Ave Maria (Bach/Gounod)",
    "C",
    60,
    `{section: Verse 1}
[C]Ave Ma[Dm]ria, [G7]gratia [C]plena,
[Am]Dominus [D7]tecum. [G]
Bene[C]dicta tu in [F]mulieribus,
et bene[Dm]dictus [G7]fructus ventris [C]tui, Iesus.

{section: Verse 2}
[Am]Sancta Ma[D7]ria, [G]Mater [C]Dei,
[F]ora pro [Dm]nobis pecca[G7]toribus,
[C]nunc et in [F]hora mortis [G7]nostrae.
[C]A[F]men. [G7]A[C]men.`,
    "Words: the Latin Ave Maria prayer (traditional, in its full form since the 16th century); music: Charles Gounod (1818–1893), 1853, superimposed on Johann Sebastian Bach's (1685–1750) Prelude No. 1 in C major, BWV 846; Latin vocal version published 1859. Complete prayer text. Source: https://en.wikipedia.org/wiki/Hail_Mary ; https://en.wikipedia.org/wiki/Ave_Maria_(Bach/Gounod)",
  ],
  [
    "ode-to-joy",
    "Ode an die Freude (Beethoven's Ninth)",
    "D",
    120,
    `{section: Verse 1}
[D]Freude, schöner [A]Götterfunken,
[D]Tochter aus E[A]lysi[D]um,
Wir be[D]treten [A]feuertrunken,
[D]Himmlische, dein [A]Heilig[D]tum.
[A]Deine Zauber [D]binden [A]wieder,
[A]Was die Mode [D]streng ge[G]teilt,[A]
[D]Alle Menschen [A]werden Brüder,
[D]Wo dein sanfter [A]Flügel [D]weilt.

{section: Chorus}
[G]Seid umschlungen [D]Millionen!
[Em]Diesen Kuß der [A]ganzen Welt!
[D]Brüder, überm [G]Sternenzelt
[D]Muß ein [A7]lieber Vater [D]wohnen.

{section: Verse 2}
[D]Wem der große [A]Wurf gelungen,
[D]Eines Freundes [A]Freund zu [D]sein,
Wer ein [D]holdes [A]Weib errungen,
[D]Mische seinen [A]Jubel [D]ein!
[A]Ja, wer auch nur [D]eine [A]Seele
[A]Sein nennt auf dem [D]Erden[G]rund![A]
[D]Und wer's nie ge[A]konnt, der stehle
[D]Weinend sich aus [A]diesem [D]Bund!

{section: Verse 3}
[D]Freude trinken [A]alle Wesen
[D]An den Brüsten [A]der Na[D]tur,
Alle [D]Guten, [A]alle Bösen
[D]Folgen ihrer [A]Rosen[D]spur.
[A]Küsse gab sie [D]uns und [A]Reben,
[A]Einen Freund, ge[D]prüft im [G]Tod,[A]
[D]Wollust ward dem [A]Wurm gegeben,
[D]Und der Cherub [A]steht vor [D]Gott.

{section: Chorus}
[G]Seid umschlungen [D]Millionen!
[Em]Diesen Kuß der [A]ganzen Welt!
[D]Brüder, überm [G]Sternenzelt
[D]Muß ein [A7]lieber Vater [D]wohnen.`,
    "Words: Friedrich Schiller (1759–1805), An die Freude, first published 1786, revised version published 1808; music: Ludwig van Beethoven (1770–1827), Symphony No. 9, 1824. The three stanzas and the chorus Beethoven sets. Source: https://en.wikipedia.org/wiki/Ode_to_Joy",
  ],
  [
    "panis-angelicus",
    "Panis angelicus (Franck)",
    "G",
    60,
    `{section: Verse 1}
[G]Panis an[C]gelicus
[G]fit panis [D7]hominum;
[G]Dat panis [C]cœlicus
[Am]figuris [D7]terminum:
[Em]O res mi[Bm]rabilis!
[C]Manducat [G]Dominum
[Am]pauper, [D7]servus et [G]humilis.

{section: Verse 2}
[G]Te trina [C]Deitas
[G]unaque [D7]poscimus:
[G]Sic nos tu [C]visita,
[Am]sicut te [D7]colimus;
[Em]Per tuas [Bm]semitas
[C]duc nos quo [G]tendimus,
[Am]Ad lucem [D7]quam inha[G]bitas.
[C]A[D7]men.[G]`,
    "Words: Thomas Aquinas (1225–1274), penultimate and final stanzas of the hymn Sacris solemniis for Corpus Christi; music: César Franck (1822–1890), 1872, later in his Messe à trois voix. Both stanzas as sung. Source: https://en.wikipedia.org/wiki/Panis_angelicus",
  ],
  [
    "ave-verum",
    "Ave verum corpus (Mozart)",
    "D",
    60,
    `{section: Verse 1}
[D]Ave verum [A]corpus, [D]natum
de Ma[G]ria [A]Vir[D]gine,
vere [D]passum, [A]immo[D]latum
in [Bm]cruce [E7]pro ho[A]mine:

{section: Verse 2}
Cuius [A]latus [D]perfo[A]ratum
unda [Em]fluxit [A7]et san[D]guine,
esto [G]nobis [D]prae[Bm]gustatum
in [Em]mortis [A7]exa[D]mine.`,
    "Words: Latin Eucharistic hymn, 14th century (anonymous); music: Wolfgang Amadeus Mozart (1756–1791), motet K. 618, 1791. The stanza Mozart sets, in his wording (unda fluxit et sanguine). Source: https://www.carus-verlag.com/en/corpus-christi/wolfgang-amadeus-mozart-ave-verum-corpus-4005100.html ; https://en.wikipedia.org/wiki/Ave_verum_corpus",
  ],
  [
    "plaisir-amour",
    "Plaisir d'amour",
    "C",
    66,
    `{section: Refrain}
[C]Plaisir d'a[G7]mour ne dure qu'un mo[C]ment,
Chagrin d'a[F]mour dure [G7]toute la [C]vie.

{section: Verse 1}
J'ai tout quit[Am]té pour l'ingrate Syl[Em]vie,
[F]Elle me quitte et prend un autre a[G7]mant.

{section: Refrain}
[C]Plaisir d'a[G7]mour ne dure qu'un mo[C]ment,
Chagrin d'a[F]mour dure [G7]toute la [C]vie.

{section: Verse 2}
Tant que cette [G7]eau coulera douce[C]ment
Vers ce ruis[G7]seau qui borde la prai[C]rie,
Je t'aime[Am]rai, me répétait Syl[Em]vie...
[F]L'eau coule encor, elle a changé pour[G7]tant!

{section: Refrain}
[C]Plaisir d'a[G7]mour ne dure qu'un mo[C]ment,
Chagrin d'a[F]mour dure [G7]toute la [C]vie.`,
    "Words: Jean-Pierre Claris de Florian (1755–1794), from his novel Célestine, 1784; music: Jean-Paul-Égide Martini (1741–1816), 1784. Both stanzas of Florian's text with refrain. Source: https://fr.wikisource.org/wiki/Page:La_chanson_fran%C3%A7aise_du_XVe_au_XXe_si%C3%A8cle.djvu/174 ; https://en.wikipedia.org/wiki/Plaisir_d%27amour",
  ],
  [
    "der-lindenbaum",
    "Der Lindenbaum (Am Brunnen vor dem Tore)",
    "D",
    80,
    `{section: Verse 1}
Am [D]Brunnen vor dem [A7]Thore
Da [D]steht ein [G]Linden[D]baum:
Ich [D]träumt' in seinem [A7]Schatten
So [D]manchen [A7]süßen [D]Traum.
Ich [A]schnitt in seine [E7]Rinde
So [A]manches [E7]liebe [A]Wort;
Es [D]zog in Freud und [G]Leide
Zu [D]ihm mich [A7]immer [D]fort.

{section: Verse 2}
Ich [Dm]mußt' auch heute [A7]wandern
Vor[Dm]bei in [A7]tiefer [Dm]Nacht,
Da [Dm]hab' ich noch im [A7]Dunkel
Die [Dm]Augen [A7]zuge[D]macht.
Und [A]seine Zweige [E7]rauschten,
Als [A]riefen [E7]sie mir [A]zu:
Komm [D]her zu mir, Ge[G]selle,
Hier [D]findst Du [A7]Deine [D]Ruh'!

{section: Verse 3}
Die [Dm]kalten Winde [A7]bliesen
Mir [Dm]grad' in's [A7]Ange[Dm]sicht;
Der [Dm]Hut flog mir vom [A7]Kopfe,
Ich [Dm]wendete [A7]mich [D]nicht.
Nun [D]bin ich manche [A7]Stunde
Ent[D]fernt von [G]jenem [D]Ort,
Und [D]immer hör' ich's [G]rauschen:
Du [D]fändest [A7]Ruhe [D]dort!`,
    "Words: Wilhelm Müller (1794–1827), Die Winterreise, in Gedichte aus den hinterlassenen Papieren eines reisenden Waldhornisten, vol. 2, 1824; music: Franz Schubert (1797–1828), Winterreise D 911 No. 5, 1827. All six stanzas, paired as in Schubert's setting. Source: https://de.wikipedia.org/wiki/Am_Brunnen_vor_dem_Tore",
  ],
  [
    "santa-lucia",
    "Santa Lucia",
    "C",
    90,
    `{section: Verse 1}
Sul [C]mare luccica l'astro d'ar[G7]gento.
Placida è l'onda, prospero è il [C]vento.
Ve[F]nite all'agile [C]barchetta mia,
[G7]Santa Lu[C]cia! [G7]Santa Lu[C]cia!

{section: Verse 2}
Con [C]questo zeffiro, così so[G7]ave,
Oh, com'è bello star sulla [C]nave!
Su [F]passeggeri, ve[C]nite via!
[G7]Santa Lu[C]cia! [G7]Santa Lu[C]cia!

{section: Verse 3}
In [C]fra le tende, bandir la [G7]cena
In una sera così se[C]rena,
Chi [F]non dimanda, chi [C]non desia?
[G7]Santa Lu[C]cia! [G7]Santa Lu[C]cia!`,
    "Italian words: Teodoro Cottrau (1827–1879), published Naples 1849, from a traditional Neapolitan barcarola; music traditional, published by Cottrau. Verses 1–3 of the Italian text (each couplet is sung twice). Source: https://en.wikipedia.org/wiki/Santa_Lucia_(song)",
  ],
  [
    "funiculi-funicula",
    "Funiculì, Funiculà",
    "D",
    116,
    `{section: Verse 1}
Ais[D]sera, Nanniné, me ne sa[A7]gliette,
tu saje ad[D]dò? (Tu saje ad[A7]dò?)
Ad[A7]dò 'sto core 'ngrato cchiù di[D]spietto,
farme nun [A7]pò! (Farme nun [D]pò!)
Ad[D]dó lo fuoco coce, ma se [G]fuje,
te lassa [D]sta! (Te lassa [A7]sta!)
E nun te corre appriesso, nun te [D]struje,
sulo a guar[A7]dà! (Sulo a guar[D]dà!)

{section: Chorus}
[D]Jamme, jamme 'ncoppa, jamme [G]jà,
[A7]Jamme, jamme 'ncoppa, jamme [D]jà,
funiculì, funi[A7]culà, funiculì, funi[D]culà,
'ncoppa, jamme [A7]jà, funiculì, funi[D]culà!

{section: Verse 2}
Né, [D]jamme da la terra a la mon[A7]tagna,
nu passo nc'[D]è! (Nu passo nc'[A7]è!)
Se [A7]vède Francia, Proceta e la [D]Spagna...
Io veco a [A7]tte! (Io veco a [D]tte!)
Ti[D]rato co la fune, ditto '[G]nfatto,
'ncielo se [D]va! ('ncielo se [A7]va!)
Se va comm' 'a lo viento a l'intra[D]satto,
guè, saglie, [A7]sà! (Guè, saglie, [D]sà!)

{section: Chorus}
[D]Jamme, jamme 'ncoppa, jamme [G]jà,
[A7]Jamme, jamme 'ncoppa, jamme [D]jà,
funiculì, funi[A7]culà, funiculì, funi[D]culà,
'ncoppa, jamme [A7]jà, funiculì, funi[D]culà!

{section: Verse 3}
Se [D]n'è sagliuta, oje né, se n'è sa[A7]gliuta,
la capa [D]già! (La capa [A7]già!)
È [A7]gghiuta, po' è turnata, po' è ve[D]nuta,
sta sempe [A7]ccà! (Sta sempe [D]ccà!)
La [D]capa vota, vota, attuorno, at[G]tuorno,
attuorno a [D]tte! (Attuorno a [A7]tte!)
'Sto core canta sempe nu ta[D]luorno:
Sposamme, oje [A7]né! (Sposamme, oje [D]né!)

{section: Chorus}
[D]Jamme, jamme 'ncoppa, jamme [G]jà,
[A7]Jamme, jamme 'ncoppa, jamme [D]jà,
funiculì, funi[A7]culà, funiculì, funi[D]culà,
'ncoppa, jamme [A7]jà, funiculì, funi[D]culà!`,
    "Words: Peppino (Giuseppe) Turco (1846–1903); music: Luigi Denza (1846–1922), published by Ricordi, 1880. Original Neapolitan text, all three verses and chorus. Source: https://en.wikipedia.org/wiki/Funicul%C3%AC,_Funicul%C3%A0 ; https://en.wikipedia.org/wiki/Peppino_Turco",
  ],
  [
    "torna-surriento",
    "Torna a Surriento",
    "Am",
    72,
    `{section: Verse 1}
[Am]Vide 'o mare quant'è [E7]bello!
Spira tantu senti[Am]mento,
Comme tu a chi tiene [Dm]mente,
Ca sce[Am]tato 'o faje sun[E7]nà.

[Am]Guarda, guà chistu ciar[E7]dino;
Siente, siè 'sti sciure 'a[Am]rancio:
'Nu prufumo accussì [Dm]fino
Dinto 'o [E7]core se ne [Am]va.

{section: Bridge}
E tu [C]dice: "Io parto, ad[G]dio!"
T'allun[G7]tane da 'stu [C]core.
Da 'sta [Dm]terra de ll'am[Am]more
Tiene 'o [B7]core 'e nun tur[E7]nà?

{section: Refrain}
Ma nun me las[A]sà,
Nun darme 'stu tur[E7]miento!
Torna a Sur[D]riento,
[E7]Famme cam[A]pà!

{section: Verse 2}
[Am]Vide 'o mare de Sur[E7]riento,
Che tesore tene 'n[Am]funno:
Chi ha girato tutt' 'o [Dm]munno,
Nun ll'ha [Am]visto comm'a [E7]ccà!

[Am]Guarda attuorno, 'sti Ssi[E7]rene
Ca te guardano 'ncan[Am]tate
E te vonno tantu [Dm]bbene,
Te vu[E7]lessero va[Am]sà!

{section: Bridge}
E tu [C]dice: "Io parto, ad[G]dio!"
T'allun[G7]tane da 'stu [C]core.
Da 'sta [Dm]terra de ll'am[Am]more
Tiene 'o [B7]core 'e nun tur[E7]nà?

{section: Refrain}
Ma nun me las[A]sà,
Nun darme 'stu tur[E7]miento!
Torna a Sur[D]riento,
[E7]Famme cam[A]pà!`,
    "Words: Giambattista De Curtis (1860–1926); music: Ernesto De Curtis (1875–1937). Deposited with SIAE 1894 per family papers, traditionally dated 1902, officially copyrighted 1905. Full Neapolitan text. Source: https://en.wikipedia.org/wiki/Torna_a_Surriento ; https://it.wikipedia.org/wiki/Giambattista_De_Curtis ; https://it.wikipedia.org/wiki/Ernesto_De_Curtis",
  ],
  [
    "die-lorelei",
    "Die Lorelei",
    "C",
    66,
    `{section: Verse 1}
Ich [C]weiß nicht, was soll es be[G7]deuten,
Daß [C]ich so [G7]traurig [C]bin;
Ein [C]Mährchen aus alten [G7]Zeiten,
Das [C]kommt mir [G7]nicht aus dem [C]Sinn.
Die [G7]Luft ist kühl und es [C]dunkelt,
Und [G7]ruhig fließt der [C]Rhein;
Der [C]Gipfel des Berges [F]funkelt
Im [C]Abend[G7]sonnen[C]schein.

{section: Verse 2}
Die [C]schönste Jungfrau [G7]sitzet
Dort [C]oben [G7]wunder[C]bar,
Ihr [C]gold'nes Geschmeide [G7]blitzet,
Sie [C]kämmt ihr [G7]gold'nes [C]Haar.
Sie [G7]kämmt es mit gold'nem [C]Kamme,
Und [G7]singt ein Lied da[C]bei;
Das [C]hat eine wunder[F]same,
Ge[C]waltige [G7]Melo[C]dei.

{section: Verse 3}
Den [C]Schiffer im kleinen [G7]Schiffe
Er[C]greift es mit [G7]wildem [C]Weh;
Er [C]schaut nicht die Felsen[G7]riffe,
Er [C]schaut nur hin[G7]auf in die [C]Höh'.
Ich [G7]glaube, die Wellen ver[C]schlingen
Am [G7]Ende Schiffer und [C]Kahn;
Und [C]das hat mit ihrem [F]Singen
Die [C]Lore-[G7]Ley ge[C]than.`,
    "Words: Heinrich Heine (1797–1856), written 1823–24, first published 1824, collected in Buch der Lieder (Die Heimkehr II), 1827; music: Friedrich Silcher (1789–1860), 1837. Complete poem (six quatrains, sung as three musical verses). Source: https://de.wikisource.org/wiki/Ich_wei%C3%9F_nicht,_was_soll_es_bedeuten",
  ],
  [
    "caro-mio-ben",
    "Caro mio ben",
    "D",
    60,
    `{section: Verse}
[D]Caro mio ben, [A7]credimi al[D]men
Senza di [G]te [A7]languisce il [D]cor.

{section: Middle}
Il tuo fe[A7]del so[D]spira o[A7]gnor
Cessa cru[E7]del, tanto ri[A]gor.

{section: Verse}
[D]Caro mio ben, [A7]credimi al[D]men
Senza di [G]te [A7]languisce il [D]cor.`,
    "Words: anonymous; music attributed to Tommaso Giordani (c. 1733–1806), c. 1785 (also attributed to Giuseppe Giordani, 1751–1798). Complete text. Source: https://en.wikipedia.org/wiki/Caro_mio_ben",
  ],
  [
    "nessun-dorma",
    "Nessun dorma (Turandot)",
    "G",
    60,
    `{section: Verse}
Nessun [G]dorma!... Tu pure, o Princi[D]pessa,
Nella tua [Em]fredda stanza
Guardi le [C]stelle
Che tremano d'a[Am]more e di spe[D]ranza.

{section: Refrain}
Ma il mio mi[G]stero è chiuso in [D]me,
Il nome [Em]mio nessun sa[C]prà!
Solo quando la [G]luce splende[D]rà,
Sulla tua [C]bocca lo di[D]rò fre[G]mente!...

{section: Verse}
Ed il mio [Em]bacio scioglierà il si[C]lenzio
Che ti fa [D]mia!...

{section: Voices}
Il nome [Em]suo nessun sa[Am]prà...
E noi do[C]vremo, ahimè, mo[D]rir!...

{section: Coda}
Di[G]legua, o [D]notte!... Tramon[Em]tate, [C]stelle!...
All'[G]alba vince[D]rò!... vince[C]rò!... vince[G]rò!`,
    "Words: Giuseppe Adami (1878–1946) and Renato Simoni (1875–1952), from Turandot, libretto first published by Ricordi 1926; music: Giacomo Puccini (1858–1924). Complete aria text from the 1926 libretto (final vincerò repeats as sung). Source: https://it.wikipedia.org/wiki/Nessun_dorma ; https://it.wikipedia.org/wiki/Giuseppe_Adami ; https://it.wikipedia.org/wiki/Renato_Simoni",
  ],
  [
    "va-pensiero",
    "Va, pensiero (Nabucco)",
    "G",
    72,
    `{section: Verse 1}
[G]Va, pensiero, sull'ali do[D]rate;
va, ti posa sui clivi, sui [G]colli,
ove olezzano tepide e [D]molli
l'aure [G]dolci del [D7]suolo na[G]tal!

{section: Verse 2}
[G]Del Giordano le rive sa[D]luta,
di Sionne le torri at[G]terrate.
O, mia [C]patria, sì bella e per[G]duta!
O, mem[C]branza, sì [G]cara e [D7]fa[G]tal!

{section: Verse 3}
[G]Arpa d'or dei fatidici [D]vati,
perché muta dal salice [G]pendi?
Le memorie nel petto rac[D]cendi,
ci fa[G]vella del [D7]tempo che [G]fu!

{section: Verse 4}
[G]O simile di Sòlima ai [D]fati
traggi un suono di crudo la[G]mento,
o t'i[C]spiri il Signore un con[G]cento
che ne in[C]fonda al pa[G]tire [D7]vir[G]tù!`,
    "Words: Temistocle Solera (1815–1878), from Nabucco, 1842, after Psalm 137; music: Giuseppe Verdi (1813–1901). Complete chorus text as set by Verdi. Source: https://it.wikipedia.org/wiki/Va,_pensiero",
  ],
  [
    "ombra-mai-fu",
    "Ombra mai fu (Serse)",
    "G",
    50,
    `{section: Recitative}
[G]Frondi tenere e belle
del mio [D]platano amato
per voi ri[G]splenda il fato.
Tuoni, [Em]lampi, e procelle
non v'ol[Am]traggino mai la cara [D]pace,
né giunga a pro[C]fanarvi [D7]austro ra[G]pace.

{section: Aria}
[G]Ombra mai [D]fu
di vege[G]tabile,
[C]cara ed a[G]mabile,
so[D7]ave [G]più.

[G]Ombra mai [Em]fu
di vege[Am]tabile,
[C]cara ed a[G]mabile,
so[C]ave [D7]più, so[D7]ave [G]più.`,
    "Words: anonymous adaptation of the libretto by Nicolò Minato (c. 1627–1698), as revised by Silvio Stampiglia; music: George Frideric Handel (1685–1759), Serse, 1738. Recitative and aria, complete (aria text repeated as sung). Source: https://it.wikipedia.org/wiki/Ombra_mai_fu",
  ],
  [
    "lascia-chio-pianga",
    "Lascia ch'io pianga (Rinaldo)",
    "G",
    60,
    `{section: A}
[G]Lascia ch'io [D]pianga
[G]mia cruda [D]sorte,
[G]e che so[C]spiri
la [D7]liber[G]tà.

{section: B}
Il [Em]duolo in[B7]franga
[Em]queste ri[B7]torte,
[Em]de' miei mar[Am]tiri
sol [B7]per pie[Em]tà.

{section: A}
[G]Lascia ch'io [D]pianga
[G]mia cruda [D]sorte,
[G]e che so[C]spiri
la [D7]liber[G]tà.`,
    "Words: Giacomo Rossi (fl. 1710–1731), from Rinaldo, 1711; music: George Frideric Handel (1685–1759). Complete aria text (da capo). Source: https://it.wikipedia.org/wiki/Lascia_ch%27io_pianga",
  ],
  [
    "voi-che-sapete",
    "Voi che sapete (Le nozze di Figaro)",
    "C",
    76,
    `{section: Refrain}
[C]Voi che sa[G7]pete
che cosa è a[C]mor,
donne, ve[G7]dete
s'io l'ho nel [C]cor.

{section: Verse 1}
[C]Quello ch'io [G7]provo
vi ridi[C]rò;
è per me [Dm]nuovo,
ca[G7]pir nol [C]so.
[Am]Sento un af[E7]fetto
pien di de[Am]sir
ch'ora è di[Dm]letto,
ch'ora è mar[G7]tir.

{section: Verse 2}
[C]Gelo, e poi [G7]sento
l'alma av[C]vampar,
e in un mo[F]mento
torno a ge[C]lar.
Ri[Am]cerco un [E7]bene
fuori di [Am]me,
non so chi 'l [Dm]tiene,
non so cos'[G7]è.

{section: Verse 3}
[C]Sospiro e [G7]gemo
senza vo[C]ler,
palpito e [F]tremo
senza sa[C]per,
non trovo [Dm]pace
notte né [G7]dì:
ma pur mi [C]piace
lan[G7]guir co[C]sì.

{section: Refrain}
[C]Voi che sa[G7]pete
che cosa è a[C]mor,
donne, ve[G7]dete
s'io l'ho nel [C]cor.`,
    "Words: Lorenzo Da Ponte (1749–1838), from Le nozze di Figaro, Act II, 1786; music: Wolfgang Amadeus Mozart (1756–1791). Complete canzona text. Source: https://it.wikisource.org/wiki/Le_nozze_di_Figaro/Atto_Secondo/Scena_terza",
  ],
  [
    "la-ci-darem",
    "Là ci darem la mano (Don Giovanni)",
    "A",
    80,
    `{section: Don Giovanni}
[A]Là ci darem la [E7]mano,
Là mi dirai di [A]sì.
Vedi, non è lon[E7]tano;
Partiam, ben [B7]mio, da [E7]qui.

{section: Zerlina}
(Vor[A]rei e non vor[E7]rei,
Mi trema un poco il [A]cor.
Felice, è ver, sa[D]rei,
Ma può bur[E7]larmi an[A]cor.)

{section: Dialogue}
[A]Vieni, mio bel di[E7]letto!
(Mi fa pietà Ma[A]setto.)
Io cangierò tua [D]sorte.
Presto... non [E7]son più [A]forte.
[E7]Andiam! An[A]diam!

{section: Both}
An[A]diam, andiam, mio [D]bene,
a risto[A]rar le [E7]pene
d'un inno[E7]cente a[A]mor.`,
    "Words: Lorenzo Da Ponte (1749–1838), from Don Giovanni, Act I, 1787; music: Wolfgang Amadeus Mozart (1756–1791). Duet text selection (main stanzas, dialogue and closing). Source: https://en.wikipedia.org/wiki/L%C3%A0_ci_darem_la_mano",
  ],
  [
    "te-voglio-bene-assaje",
    "Te voglio bene assaje",
    "G",
    100,
    `{section: Verse 1}
'Nzomma [G]songh'io lo fauzo?
Appila, sié' ma[D]esta:
Ca ll'arta toja è [D7]chesta
Lo dico 'mmere[G]tá.
Io jastemmá vor[C]ría
lo juorno che t'a[G]maje!

{section: Refrain}
Io te voglio bbene as[D]saie
e tu nun pienze a [G]mme.

{section: Verse 2}
Pec[G]ché quanno me vide
te 'ngrife comm' 'a [D]gatto?
Nenne' che t'aggio [D7]fatto
ca no mme puo' ve[G]dé?
Io t' 'aggio amato [C]tanto,
si t'amo tu lo [G]saie

{section: Refrain}
Te voglio bene as[D]saie
e tu nun pienze a [G]me.

{section: Verse 3}
La [G]notte tutte dormeno
ma io che bbuo' dur[D]mi'!
penzanno a nnenna [D7]mia
me sento ascevu[G]li'
li quarte d'ora [C]sonano
a uno, a ddoie, a [G]ttre:

{section: Refrain}
Io te voglio bbene as[D]saie
e tu nun pienze a [G]mme.`,
    "Words: attributed to Raffaele Sacco (1787–1872), 1839; music attributed to Gaetano Donizetti (1797–1848) or Filippo Campanella. Verses 1, 2 and 4 of the Neapolitan text. Source: https://it.wikipedia.org/wiki/Te_voglio_bene_assaje ; https://it.wikipedia.org/wiki/Raffaele_Sacco",
  ],
  [
    "vissi-darte",
    "Vissi d'arte (Tosca)",
    "Am",
    60,
    `{section: Verse 1}
[Am]Vissi d'arte, [Dm]vissi d'a[Am]more,
non feci mai [E7]male ad anima [Am]viva!
Con man fur[Dm]tiva
quante mi[E7]serie conobbi aiu[Am]tai.

{section: Verse 2}
[C]Sempre con fe' sin[G7]cera
la mia pre[C]ghiera
ai santi ta[F]bernacoli [G7]salì.
[C]Sempre con fe' sin[G7]cera
diedi fiori agli al[C]tar.

{section: Refrain}
[Am]Nell'ora del do[Dm]lore
per[G7]ché, perché, Si[C]gnore,
per[F]ché me ne rimu[E7]neri co[Am]sì?

{section: Verse 3}
[C]Diedi gioielli della Ma[F]donna al manto,
e diedi il [G7]canto agli astri, al [C]ciel,
che ne ridean più [G7]belli.
[Am]Nell'ora del do[Dm]lore,
per[G7]ché, perché, Si[C]gnor,
ah, per[F]ché me ne rimu[G7]neri co[C]sì?`,
    "Words: Luigi Illica (1857–1919) and Giuseppe Giacosa (1847–1906), Tosca, 1900; music: Giacomo Puccini (1858–1924). Complete aria text. Source: https://en.wikipedia.org/wiki/Vissi_d%27arte",
  ],
  [
    "un-bel-di",
    "Un bel dì, vedremo (Madama Butterfly)",
    "G",
    60,
    `{section: Verse 1}
[G]Un bel dì, vedremo
levarsi un fil di [Em]fumo sull'estremo
con[C]fin del [D]mare.
E poi la nave ap[G]pare.
Poi la nave [Em]bianca
entra nel [C]porto, romba il suo sa[D7]luto.

{section: Verse 2}
[G]Vedi? È venuto!
Io non gli scendo in[Em]contro. Io no. Mi metto
là sul [C]ciglio del colle e as[G]petto, e aspetto
gran [Am]tempo e non mi [D7]pesa
la lunga at[G]tesa.

{section: Verse 3}
[Em]E... uscito dalla folla cit[Am]tadina
un uomo, un [B7]picciol punto
s'avvia per la col[Em]lina.
[C]Chi sarà? Chi sa[G]rà?
E come sarà [D]giunto
che di[Am]rà? Che di[D7]rà?

{section: Verse 4}
[G]Tutto questo av[C]verrà,
te lo pro[G]metto.
Tienti la tua pa[Em]ura, io con si[C]cura
[D7]fede l'as[G]petto.`,
    "Words: Luigi Illica (1857–1919) and Giuseppe Giacosa (1847–1906), Madama Butterfly, 1904 (first Ricordi libretto); music: Giacomo Puccini (1858–1924). Lyric selection (opening and closing lines of the aria). Source: https://en.wikipedia.org/wiki/Un_bel_d%C3%AC,_vedremo",
  ],
  [
    "e-lucevan-le-stelle",
    "E lucevan le stelle (Tosca)",
    "Am",
    54,
    `{section: Verse 1}
[Am]E lucevan le [Dm]stelle...
ed olez[E7]zava la [Am]terra,
stridea l'[Dm]uscio dell'orto...
e un passo sfio[E7]rava la rena...
[Am]Entrava ella fra[Dm]grante,
mi ca[E7]dea fra le [Am]braccia.

{section: Verse 2}
[C]O! dolci baci, o [G]languide ca[Am]rezze,
mentr'io fre[F]mente le belle forme disci[E7]oglie[Am]a dai veli!
[Dm]Svanì per sempre il [Am]sogno mio d'a[E7]more.
[Am]L'ora è fug[Dm]gita, e muoio dispe[E7]rato!
E muoio dispe[Am]rato!
E non ho a[Dm]mato mai tanto la [Am]vita,
[E7]tanto la [Am]vita!`,
    "Words: Luigi Illica (1857–1919) and Giuseppe Giacosa (1847–1906), Tosca, 1900; music: Giacomo Puccini (1858–1924). Complete aria text. Source: https://en.wikipedia.org/wiki/E_lucevan_le_stelle",
  ],
  [
    "quando-men-vo",
    "Quando m'en vo' (La bohème)",
    "D",
    90,
    `{section: Verse 1}
[D]Quando m'en vo' so[A7]letta per la via,
la gente sosta e [D]mira,
e la bellezza [G]mia
tutta ri[D]cerca in me,
ri[A7]cerca in me da capo a [D]pie'.

{section: Verse 2}
[D]Ed assaporo al[Bm]lor la bramosia sot[Em]til,
che da gli [A7]occhi tra[D]spira
e dai pa[G]lesi vezzi in[D]tender sa
[E7]alle occulte bel[A7]tà.
Così l'ef[D]fluvio del de[G]sìo tutta m'ag[D]gira,
fe[A7]lice mi [D]fa!

{section: Verse 3}
E [Bm]tu che sai, che [Em]memori e ti [A7]struggi
da me tanto ri[D]fuggi?
So [G]ben: le angoscie tue non le vuoi [D]dir,
ma ti [A7]senti mo[D]rir!`,
    "Words: Luigi Illica (1857–1919) and Giuseppe Giacosa (1847–1906), La bohème, 1896; music: Giacomo Puccini (1858–1924). Musetta's waltz, main text. Source: https://www.ipasource.com/wp-content/uploads/ipa-source/samples/poems/15994.pdf",
  ],
  [
    "casta-diva",
    "Casta diva (Norma)",
    "G",
    60,
    `{section: Verse 1}
[G]Casta Diva, che inar[D7]genti
queste sacre antiche [G]piante,
a noi [C]volgi il bel sem[G]biante
senza [Em]nube e [D7]senza [G]vel.

{section: Verse 2}
[G]Tempra, o diva,
tempra tu de' cori ar[D7]denti,
tempra ancor lo zelo au[G]dace,
spargi in [C]terra quella [G]pace
che re[Em]gnar tu [D7]fai nel [G]ciel.`,
    "Words: Felice Romani (1788–1865), Norma, 1831; music: Vincenzo Bellini (1801–1835). The cavatina's two stanzas. Source: https://www.teatroregio.torino.it/sites/default/files/uploads/inline-files/Norma%20-%20Libretto%20digitale.pdf",
  ],
  [
    "una-furtiva-lagrima",
    "Una furtiva lagrima (L'elisir d'amore)",
    "Am",
    60,
    `{section: Verse 1}
[Am]Una furtiva [E7]lagrima
negli occhi suoi spun[Am]tò:
Quelle fe[Dm]stose giovani
invidi[E7]ar sem[Am]brò.

{section: Verse 2}
[C]Che più cercando io [G7]vo?
Che più cercando io [C]vo?
M'ama! Sì, [F]m'ama,
lo [C]vedo, lo [G7]vedo.

{section: Verse 3}
[Am]Un solo istante i [E7]palpiti
del suo bel cor sen[Am]tir!
I miei so[Dm]spir confondere
per poco a' [E7]suoi so[Am]spir!

{section: Coda}
[A]Cielo, si può mo[E7]rir;
di più non chiedo, non [A]chiedo.
Ah, [D]cielo! Si può! Si [A]può morir!
Di più non [E7]chiedo, non [A]chiedo.`,
    "Words: Felice Romani (1788–1865), L'elisir d'amore, 1832; music: Gaetano Donizetti (1797–1848). Lyric selection. Source: https://en.wikipedia.org/wiki/Una_furtiva_lagrima",
  ],
  [
    "vogelfanger",
    "Der Vogelfänger bin ich ja (Die Zauberflöte)",
    "G",
    100,
    `{section: Verse 1}
Der [G]Vogelfänger bin ich [D7]ja,
stets lustig, heißa! hopsa[G]sa!
Der Vogelfänger ist be[D7]kannt
bei Alt und Jung im ganzen [G]Land.
Weiß mit dem [C]Locken umzu[G]geh'n
und mich aufs [D7]Pfeifen zu ver[G]steh'n.
Drum kann ich [C]froh und lustig [G]sein,
denn alle [D7]Vögel sind ja [G]mein.

{section: Verse 2}
Der [G]Vogelfänger bin ich [D7]ja,
stets lustig, heißa! hopsa[G]sa!
Der Vogelfänger ist be[D7]kannt
bei Alt und Jung im ganzen [G]Land.
Ein Netz für [C]Mädchen möchte [G]ich;
ich fing' sie [D7]dutzendweis für [G]mich.
Dann sperrte [C]ich sie bei mir [G]ein,
und alle [D7]Mädchen wären [G]mein.`,
    "Words: Emanuel Schikaneder (1751–1812), Die Zauberflöte, 1791; music: Wolfgang Amadeus Mozart (1756–1791). The two stanzas of the 1791 libretto (modernized spelling). Source: https://dme.mozarteum.at/libretti-edition/pdf/LV_421.pdf",
  ],
  [
    "belle-nuit",
    "Belle nuit, ô nuit d'amour (Les contes d'Hoffmann)",
    "D",
    66,
    `{section: Refrain}
[D]Belle nuit, ô nuit d'a[A7]mour,
Souris à nos i[D]vresses !
Nuit plus douce que le [A7]jour !
Ô belle nuit d'a[D]mour !

{section: Verse 1}
[D]Le temps fuit et sans re[A7]tour
Emporte nos ten[D]dresses ;
Loin de cet heu[G]reux sé[D]jour
Le temps [A7]fuit sans re[D]tour !

{section: Verse 2}
[Bm]Zéphyrs em[Em]brasés,
[A7]Versez-nous vos ca[D]resses !
[Bm]Zéphyrs em[Em]brasés,
[A7]Donnez-nous vos bai[D]sers !

{section: Refrain}
[D]Belle nuit, ô nuit d'a[A7]mour,
Souris à nos i[D]vresses !
Nuit plus douce que le [A7]jour !
Ô belle nuit d'a[D]mour !`,
    "Words: Jules Barbier (1825–1901), Les contes d'Hoffmann, 1881; music: Jacques Offenbach (1819–1880). Complete Barcarolle text. Source: https://en.wikipedia.org/wiki/Belle_nuit,_%C3%B4_nuit_d%27amour",
  ],
  [
    "au-fond-du-temple",
    "Au fond du temple saint (Les pêcheurs de perles)",
    "D",
    66,
    `{section: Verse 1}
[D]Au fond du temple saint
pa[G]ré de fleurs et [D]d'or,
Une femme ap[A7]paraît !
Je crois la voir en[D]core !
[D]La foule pros[G]ternée
La re[D]garde, é[A7]tonnée,
Et murmure tout [D]bas :
Voyez, c'est la dé[G]esse
Qui dans l'ombre se [D]dresse,
Et vers [A7]nous tend les [D]bras !

{section: Verse 2}
[D]Son voile se sou[G]lève !
Ô vi[D]sion ! ô [A7]rêve !
La foule est à ge[D]noux !

{section: Chorus}
[D]Oui, c'est elle !
C'est la dé[G]esse
Plus char[D]mante et plus [A7]belle !
[D]Oui, c'est elle !
C'est la dé[G]esse
Qui des[A7]cend parmi [D]nous !
Son voile se sou[G]lève
Et la [A7]foule est à ge[D]noux !

{section: Verse 3}
[D]Oh oui, jurons de rester a[A7]mis !
Oui, c'est elle ! C'est la dé[D]esse !
En ce jour qui vient nous u[G]nir,
Et fidèle à ma pro[D]messe,
Comme un frère je [A7]veux te ché[D]rir !
[D]Oui, partageons le même [G]sort,
Soyons [D]unis jus[A7]qu'à la [D]mort !`,
    "Words: Michel Carré (1821–1872) and Eugène Cormon (1810–1903), Les pêcheurs de perles, 1863; music: Georges Bizet (1838–1875). Lyric selection from the duet. Source: https://en.wikipedia.org/wiki/Au_fond_du_temple_saint",
  ],
  [
    "mon-coeur-souvre",
    "Mon cœur s'ouvre à ta voix (Samson et Dalila)",
    "D",
    60,
    `{section: Verse 1}
[D]Mon cœur s'ouvre à ta [G]voix,
comme s'ouvrent les [D]fleurs
aux baisers de l'au[A7]rore !
Mais, ô mon bien[D]aimé,
pour mieux sécher mes [G]pleurs,
que ta [A7]voix parle en[D]core !
[Bm]Dis-moi qu'à Dalila
tu re[Em]viens pour jamais.
Re[A7]dis à ma tendresse
les ser[D]ments d'autrefois,
ces ser[A7]ments que j'ai[D]mais !

{section: Refrain}
Ah ! ré[G]ponds à ma ten[D]dresse !
Verse-[A7]moi, verse-moi l'i[D]vresse !
Ah ! ré[G]ponds à ma ten[D]dresse !
Verse-[A7]moi, verse-moi l'i[D]vresse !

{section: Verse 2}
[D]Ainsi qu'on voit des [G]blés
les épis ondu[D]ler
sous la brise lé[A7]gère,
ainsi frémit mon [D]cœur,
prêt à se conso[G]ler,
à ta [A7]voix qui m'est [D]chère !
[Bm]La flèche est moins rapide
à por[Em]ter le trépas,
que ne [A7]l'est ton amante
à vo[D]ler dans tes [A7]bras ![D]

{section: Refrain}
Ah ! ré[G]ponds à ma ten[D]dresse !
Verse-[A7]moi, verse-moi l'i[D]vresse !
Ah ! ré[G]ponds à ma ten[D]dresse !
Verse-[A7]moi, verse-moi l'i[D]vresse !`,
    "Words: Ferdinand Lemaire (1832–1879), Samson et Dalila, 1877; music: Camille Saint-Saëns (1835–1921). Both stanzas of the aria (Samson's interjections omitted). Source: https://en.wikipedia.org/wiki/Mon_c%C5%93ur_s%27ouvre_%C3%A0_ta_voix",
  ],
  [
    "seguidilla",
    "Séguedille (Carmen)",
    "Am",
    120,
    `{section: Refrain}
[Am]Près des remparts de Sé[E7]ville,
Chez mon ami Lillas Pas[Am]tia,
J'irai danser la sé[Dm]guedille
Et [E7]boire du manza[Am]nilla !

{section: Verse 1}
[C]Oui, mais toute seule on s'en[G7]nuie,
Et les vrais plaisirs sont à [C]deux ;
Donc, pour me tenir compa[F]gnie,
J'emmène[G7]rai mon amou[C]reux...
[Am]Mon amoureux ! il est au [E7]diable
Je l'ai mis à la porte hi[Am]er...
Mon pauvre cœur, très conso[Dm]lable,
Mon cœur est [E7]libre comme [Am]l'air...

{section: Verse 2}
[C]J'ai des galants à la dou[G7]zaine,
Mais ils ne sont pas à mon [C]gré ;
Voici la fin de la se[F]maine
Qui veut m'ai[G7]mer, je l'aime[C]rai.
[Am]Qui veut mon âme elle est à [E7]prendre...
Vous arrivez au bon mo[Am]ment :
Je n'ai guère le temps d'at[Dm]tendre,
Car avec [E7]mon nouvel a[Am]mant...

{section: Refrain}
[Am]Près de la porte de Sé[E7]ville,
Chez mon ami Lillas Pas[Am]tia,
J'irai danser la sé[Dm]guedille
Et [E7]boire du manza[Am]nilla.`,
    "Words: Henri Meilhac (1830–1897) and Ludovic Halévy (1834–1908), Carmen, 1875; music: Georges Bizet (1838–1875). The Séguedille as printed in the libretto (opening Près des remparts, closing Près de la porte). Source: https://fr.wikisource.org/wiki/Carmen_(op%C3%A9ra)/Acte_premier ; https://opera-lausanne.ch/app/uploads/2024/04/carmen_bizet_livret.pdf",
  ],
  [
    "flower-duet",
    "Sous le dôme épais (Lakmé)",
    "G",
    60,
    `{section: Verse 1}
[G]Sous le dôme é[D7]pais où le blanc jas[G]min
À la rose s'as[D7]semble,
Sur la rive en [G]fleurs, riant au ma[C]tin,
Viens, des[D7]cendons en[G]semble.

{section: Verse 2}
[G]Doucement glissons ; de son flot char[D7]mant
Suivons le courant fu[G]yant ;
Dans l'onde fré[C]missante,
D'une main noncha[G]lante,
Viens, gagnons le [Em]bord
Où la source [Am]dort.
Et l'oi[D7]seau, l'oiseau [G]chante.

{section: Verse 3}
[G]Sous le dôme é[D7]pais, sous le blanc jas[G]min,
Ah ! des[D7]cendons en[G]semble !`,
    "Words: Edmond Gondinet (1828–1888) and Philippe Gille (1831–1901), Lakmé, 1883; music: Léo Delibes (1836–1891). Lyric selection of the duet (Mallika's line). Source: https://en.wikipedia.org/wiki/D%C3%B4me_%C3%A9pais_le_jasmin",
  ],
  [
    "largo-al-factotum",
    "Largo al factotum (Il barbiere di Siviglia)",
    "C",
    140,
    `{section: Verse 1}
[C]Largo al factotum della cit[G7]tà.
Presto a bottega che l'alba è [C]già.
Ah, che bel vivere, che bel pia[F]cere
per un bar[G7]biere di quali[C]tà!

{section: Refrain}
Ah, [C]bravo Figaro! Bravo, bra[G7]vissimo!
Fortunatissimo per veri[C]tà!

{section: Verse 2}
[C]Pronto a far tutto, la notte e il [G7]giorno
sempre d'intorno in giro [C]sta.
Miglior cuccagna per un bar[F]biere,
vita più [G7]nobile, no, non si [C]da.

{section: Verse 3}
[Am]Tutti mi chiedono, tutti mi [Dm]vogliono,
donne, ra[G7]gazzi, vecchi, fan[C]ciulle:
[C]Figaro! Figaro! [G7]Figaro!
[C]Figaro qua, Figaro [G7]là,
Figaro [C]su, Figaro [G7]giù.

{section: Verse 4}
[C]Pronto prontissimo son come il [G7]fulmine:
sono il factotum della cit[C]tà.
Ah, bravo Figaro! Bravo, bra[F]vissimo;
a te for[G7]tuna non manche[C]rà.`,
    "Words: Cesare Sterbini (1784–1831), Il barbiere di Siviglia, 1816; music: Gioachino Rossini (1792–1868). Short lyric selection. Source: https://en.wikipedia.org/wiki/Largo_al_factotum",
  ],
  [
    "die-forelle",
    "Die Forelle",
    "G",
    100,
    `{section: Verse 1}
In [G]einem Bächlein [D7]helle,
Da schoß in [G]froher Eil
Die launische [D7]Forelle
Vor[A7]über, wie ein [D]Pfeil.
Ich [G]stand an dem Ge[C]stade
Und [G]sah in süßer [D7]Ruh
Des [G]muntern Fischleins [C]Bade
Im [G]klaren [D7]Bächlein [G]zu.

{section: Verse 2}
Ein [G]Fischer mit der [D7]Rute
Wohl an dem [G]Ufer stand,
Und sah's mit kaltem [D7]Blute,
Wie [A7]sich das Fischlein [D]wand.
So [G]lang dem Wasser [C]Helle,
So [G]dacht ich, nicht ge[D7]bricht,
So [G]fängt er die Fo[C]relle
Mit [G]seiner [D7]Angel [G]nicht.

{section: Verse 3}
Doch [G]endlich ward dem [D7]Diebe
Die Zeit zu [G]lang. Er macht
Das Bächlein tückisch [D7]trübe,
Und [A7]eh ich es ge[D]dacht,
So [G]zuckte seine [C]Rute,
Das [G]Fischlein zappelt [D7]dran,
Und [G]ich mit regem [C]Blute
Sah [G]die Be[D7]trogne [G]an.`,
    'Words: Christian Friedrich Daniel Schubart (1739–1791), 1783; music: Franz Schubert (1797–1828), D 550, 1817. Stanzas 1–3 of the original, as Schubert set them (with his "Fischleins"). Source: https://www.lieder.net/lieder/get_text.html?TextId=14668',
  ],
  [
    "an-die-musik",
    "An die Musik",
    "D",
    60,
    `{section: Verse 1}
Du [D]holde Kunst, in [A]wie viel grauen [D]Stunden,
Wo [G]mich des Lebens [D]wilder Kreis um[A]strickt,
Hast [D]du mein Herz zu [Bm]warmer Lieb ent[Em]zunden,
Hast [D]mich in eine [A7]beßre Welt ent[D]rückt!

{section: Verse 2}
Oft [D]hat ein Seufzer, [A]deiner Harf ent[D]flossen,
Ein [G]süßer, heiliger [D]Akkord von [A]dir,
Den [D]Himmel beßrer [Bm]Zeiten mir er[Em]schlossen,
Du [D]holde Kunst, ich [A7]danke dir da[D]für!`,
    "Words: Franz von Schober (1796–1882); music: Franz Schubert (1797–1828), D 547, 1817, published 1827. Complete text. Source: https://www.lieder.net/lieder/get_text.html?TextId=25179",
  ],
  [
    "auf-flugeln",
    "Auf Flügeln des Gesanges",
    "G",
    66,
    `{section: Verse 1}
Auf [G]Flügeln des Ge[D7]sanges,
Herz[G]liebchen, trag ich dich [C]fort,
[G]Fort nach den Fluren des [Em]Ganges,
[A7]Dort weiß ich den schönsten [D]Ort;
Dort [G]liegt ein rotblühender [C]Garten
Im [G]stillen [Em]Monden[D]schein,
Die [G]Lotosblumen er[C]warten
Ihr [G]trautes [D7]Schwester[G]lein.

{section: Verse 2}
Die [G]Veilchen kichern und [D7]kosen,
Und [G]schaun nach den Sternen em[C]por,
[G]Heimlich erzählen die [Em]Rosen
Sich [A7]duftende Märchen ins [D]Ohr.
Es [G]hüpfen herbei und [C]lauschen
Die [G]frommen, [Em]klugen Ga[D]zelln,
Und [G]in der Ferne [C]rauschen
Des [G]heilgen [D7]Stromes [G]Well'n.

{section: Verse 3}
Dort [G]wollen wir nieder[C]sinken
Unter [G]dem [Em]Palmen[D]baum,
Und [G]Liebe und Ruhe [C]trinken,
Und [G]träumen [D7]seligen [G]Traum.`,
    'Words: Heinrich Heine (1797–1856), Buch der Lieder (Lyrisches Intermezzo no. 9), 1827; music: Felix Mendelssohn (1809–1847), op. 34 no. 2, 1834. Complete text (Mendelssohn\'s "heilgen"). Source: https://www.lieder.net/lieder/get_text.html?TextId=32294',
  ],
  [
    "du-bist-wie-eine-blume",
    "Du bist wie eine Blume",
    "C",
    56,
    `{section: Verse 1}
Du [C]bist wie eine [G]Blume,
So [C]hold und schön und [F]rein;
Ich [C]schau dich an, und [Am]Wehmut
Schleicht [D7]mir ins Herz hi[G]nein.

{section: Verse 2}
Mir [C]ist, als ob ich die [G7]Hände
Aufs [C]Haupt dir legen [F]sollt,
[C]Betend, daß Gott dich er[Am]halte
So [F]rein und [G7]schön und [C]hold.`,
    "Words: Heinrich Heine (1797–1856), Buch der Lieder (Die Heimkehr no. 47), 1827; music: Robert Schumann (1810–1856), Myrthen op. 25 no. 24, 1840. Complete text, spelling lightly modernized. Source: https://de.wikisource.org/wiki/Du_bist_wie_eine_Blume",
  ],
  [
    "widmung",
    "Widmung",
    "G",
    100,
    `{section: Verse 1}
Du meine [G]Seele, du mein [D]Herz,
Du meine [D7]Wonn', o du mein [G]Schmerz,
Du meine [C]Welt, in der ich [G]lebe,
Mein Himmel [A7]du, darein ich [D]schwebe,
O du mein [G]Grab, in das hi[C]nab
Ich ewig [G]meinen [D7]Kummer [G]gab!

{section: Verse 2}
Du bist die [Em]Ruh, du bist der [Bm]Frieden,
Du bist vom [C]Himmel mir be[D]schieden.
Daß du mich [Em]liebst, macht mich mir [Bm]wert,
Dein Blick hat [C]mich vor mir ver[D7]klärt,
Du hebst mich [G]liebend über [C]mich,
Mein guter [G]Geist, mein [D7]beßres [G]Ich!`,
    'Words: Friedrich Rückert (1788–1866), Liebesfrühling (written 1821); music: Robert Schumann (1810–1856), Myrthen op. 25 no. 1, 1840. Complete text (Schumann\'s "vom Himmel"). Source: https://www.lieder.net/lieder/get_text.html?TextId=14027',
  ],
  [
    "ich-liebe-dich",
    "Ich liebe dich (Zärtliche Liebe)",
    "G",
    72,
    `{section: Verse 1}
Ich [G]liebe dich, so [D]wie du mich,
Am [G]Abend und am [D]Morgen,
Noch [G]war kein Tag, wo [C]du und ich
Nicht [G]teilten [D7]unsre [G]Sorgen.

{section: Verse 2}
Auch [G]waren sie für [D]dich und mich
Ge[G]teilt leicht zu er[D]tragen;
Du [G]tröstetest im [C]Kummer mich,
Ich [G]weint in [D7]deine [G]Klagen.

{section: Verse 3}
Drum [G]Gottes Segen [Em]über dir,
Du, [Am]meines Lebens [D]Freude.
Gott [G]schütze dich, er[C]halt dich mir,
Schütz [G]und er[D7]halt uns [G]beide.`,
    "Words: Karl Friedrich Wilhelm Herrosee (1764–1821); music: Ludwig van Beethoven (1770–1827), Zärtliche Liebe, WoO 123, c. 1795, published 1803. Complete text as Beethoven set it. Source: https://www.lieder.net/lieder/get_text.html?TextId=7932",
  ],
  [
    "komm-lieber-mai",
    "Komm, lieber Mai (Sehnsucht nach dem Frühlinge)",
    "C",
    90,
    `{section: Verse 1}
[C]Komm, lieber Mai, und [G7]mache
Die [C]Bäume wieder [G]grün,
Und [C]laß mir an dem [F]Bache
Die [C]kleinen [G7]Veilchen [C]blühn!
Wie [G]möcht ich doch so [C]gerne
Ein [G]Veilchen wieder [C]sehn,
Ach, [F]lieber Mai, wie [C]gerne
Ein[C]mal spa[G7]zieren [C]gehn!

{section: Verse 2}
Zwar [C]Wintertage [G7]haben
Wohl [C]auch der Freuden [G]viel;
Man [C]kann im Schnee eins [F]traben
Und [C]treibt manch [G7]Abend[C]spiel,
Baut [G]Häuserchen von [C]Karten,
Spielt [G]Blindekuh und [C]Pfand;
Auch [F]gibt's wohl Schlitten[C]fahrten
Aufs [C]liebe [G7]freie [C]Land.

{section: Verse 3}
Ach, [C]wenn's doch erst ge[G7]linder
Und [C]grüner draußen [G]wär!
Komm, [C]lieber Mai, wir [F]Kinder,
Wir [C]bitten [G7]dich gar [C]sehr!
O [G]komm und bring vor [C]allen
Uns [G]viele Veilchen [C]mit,
Bring [F]auch viel Nachti[C]gallen
Und [C]schöne [G7]Kuckucks [C]mit!`,
    "Words: Christian Adolf Overbeck (1755–1821), Fritzchens Lieder, 1775; music: Wolfgang Amadeus Mozart (1756–1791), Sehnsucht nach dem Frühlinge, K. 596, 1791. Stanzas 1, 2 and 5 of the original, as Mozart set them. Source: https://www.lieder.net/lieder/get_text.html?TextId=12334",
  ],
  [
    "marechiare",
    "Marechiare",
    "D",
    100,
    `{section: Verse 1}
[D]Quanno sponta la luna a Mare[A7]chiare
pure li pisce nce fann' a l'am[D]more,
se re[G]votano l'onne de lu [D]mare,
pe la [Em]priezza cagneno cu[A7]lore
quanno [D]sponta la [A7]luna a Mare[D]chiare.

{section: Verse 2}
A Ma[D]rechiare nce sta na fe[A7]nesta,
pe' la passione mia nce tuzzu[D]lea,
nu ca[G]rofano adora int'a na [D]testa,
passa l'[Em]acqua pe sotto e mur[A7]muléa,
A Ma[D]rechiare nce [A7]sta na fe[D]nesta.

{section: Refrain}
Ah! [A7]Ah!
A Ma[D]rechiare, a [G]Marechiare,
nce [D]sta na [A7]fene[D]sta.

{section: Verse 3}
Chi [D]dice ca li stelle so lu[A7]cente
nun sape l'uocchie ca tu tiene n[D]fronte.
Sti doje [G]stelle li saccio io su[D]lamente,
dint'a lu [Em]core ne tengo li [A7]ponte.
Chi [D]dice ca li [A7]stelle so lu[D]cente?

{section: Verse 4}
Sce[D]tate, Carulì, ca l'aria è [A7]doce.
Quanno maie tanto tiempo aggio aspet[D]tato?
P'accom[G]pagnà li suone cu la [D]voce
stasera na chi[Em]tarra aggio por[A7]tato.
Sce[D]tate, Carulì, [A7]ca l'aria è [D]doce.

{section: Refrain}
Ah! [A7]Ah!
O sce[D]tate, o [G]scetate,
scetate, Ca[D]rulì, ca l'[A7]aria è [D]doce.`,
    "Words: Salvatore Di Giacomo (1860–1934); music: Francesco Paolo Tosti (1846–1916), 1886. Complete text in Neapolitan. Source: https://nap.wikipedia.org/wiki/Marechiare ; https://it.wikipedia.org/wiki/Marechiare",
  ],
  [
    "core-ngrato",
    "Core 'ngrato",
    "Am",
    70,
    `{section: Verse 1}
[Am]Catarì, Catarì,
pecchè me [E7]dici
sti parole a[Am]mare;
pecchè me [Dm]parle
e 'o core me tur[E7]miente, Catarì?
Nun te scur[Am]dà
ca t'aggio [Dm]date 'o core,
Ca[E7]tarì, nun te scur[Am]dà!
[A]Catarì, Catarì, che vene
a dicere stu par[E7]là
ca me dà spaseme?
Tu nun 'nce pienze a stu dulore [A]mio,
tu nun 'nce [D]pienze,
tu nun [E7]te ne [A]cure.

{section: Chorus}
[A]Core, core [D]'ngrato,
t'aie pigliato 'a vita [A]mia,
tutt'è pas[E7]sato e
nun 'nce pienze cchiù[A]!

{section: Verse 2}
[Am]Catarì, Catarì,
tu nun 'o saie ca 'nfino int' 'a na [E7]chiesa
io so' trasuto e aggio priato a [Am]Dio,
Catarì.
E ll'aggio ditto pure a 'o cunfes[Dm]sore:
I' sto' a suffrì pe chella [E7]llà!
Sto a suffrì, sto a suf[Am]frì,
nun se po [E7]credere,
sto' a suffrì tutte li [Am]strazie!
E 'o cunfessore ch'è persona [Dm]santa
m'ha ditto: figlio mio, [E7]lassala sta', lassala [Am]sta'!

{section: Chorus}
[A]Core, core [D]'ngrato,
t'aie pigliato 'a vita [A]mia,
tutt'è pas[E7]sato e
nun 'nce pienze cchiù[A]!`,
    "Words: Riccardo Cordiferro (pseudonym of Alessandro Sisca, 1875–1940); music: Salvatore Cardillo (1874–1947), 1911. Complete text in Neapolitan. Source: https://www.lieder.net/lieder/get_text.html?TextId=4017",
  ],
  [
    "mattinata",
    "Mattinata",
    "G",
    100,
    `{section: Verse}
L'au[G]rora, di bianco ve[D7]stita,
Già l'uscio di[G]schiude al gran sol,
Di [G]già con le rose sue [Em]dita
Ca[A7]rezza de' fiori lo [D]stuol!
Com[G]mosso da un fremito ar[C]cano
In[G]torno il creato già [D]par,
E [G]tu non ti desti, ed in[C]vano
Mi [Am]sto qui do[D7]lente a can[G]tar.

{section: Refrain}
[C]Metti anche tu la [G]veste bianca
e [A7]schiudi l'uscio al tuo can[D]tor!
[G]Ove non sei la [C]luce manca,
[G]ove tu [D7]sei nasce l'a[G]mor!`,
    "Words and music: Ruggero Leoncavallo (1857–1919), 1904. Complete text. Source: https://www.lieder.net/lieder/get_text.html?TextId=10075",
  ],
  [
    "la-paloma",
    "La paloma",
    "G",
    76,
    `{section: Verse 1}
Cuando sa[G]lí de la Habana,
¡válgame [D7]Dios!
Nadie me ha visto salir
si no fui [G]yo.
Y una linda guachinanga,
allá voy [D7]yo,
que se vino tras de mí,
que sí se[G]ñor.

{section: Refrain}
Si a tu ven[C]tana llega
una pa[G]loma,
trátala con ca[D7]riño
que es mi per[G]sona.
Cuéntale tus a[C]mores,
bien de mi [G]vida,
corónala de [D7]flores
que es cosa [G]mía.
¡Ay, chinita, que [D7]sí!
¡Ay, que dame tu a[G]mor!
¡Ay, que vente con[D7]migo,
chinita, a donde vivo [G]yo!

{section: Verse 2}
El día [G]que nos casemos,
¡válgame [D7]Dios!
en la semana que hay ir
me hace re[G]ír.
Desde la iglesia juntitos,
que sí se[D7]ñor,
nos iremos a dormir,
allá voy [G]yo.

{section: Refrain}
Si a tu ven[C]tana llega
una pa[G]loma,
trátala con ca[D7]riño
que es mi per[G]sona.
Cuéntale tus a[C]mores,
bien de mi [G]vida,
corónala de [D7]flores
que es cosa [G]mía.
¡Ay, chinita, que [D7]sí!
¡Ay, que dame tu a[G]mor!
¡Ay, que vente con[D7]migo,
chinita, a donde vivo [G]yo!`,
    "Words and music: Sebastián Iradier (Yradier) (1809–1865), c. 1863. Verses 1 and 2 of the original with refrain; spelling lightly modernized. Source: https://www.lieder.net/lieder/get_text.html?TextId=17591",
  ],
  [
    "hallelujah-chorus",
    "Hallelujah Chorus (Messiah)",
    "D",
    92,
    `{section: Chorus}
[D]Hallelujah! [A]Hallelujah!
[D]Hallelujah! [A]Hallelujah! [D]Hallelujah!

{section: Verse 1}
For the [D]Lord God omnipotent [A]reigneth.
[D]Hallelujah! [A]Hallelujah! [D]Hallelujah!
For the [D]Lord God omnipotent [A]reigneth.
[D]Hallelujah! [A]Hallelujah! [D]Hallelujah!

{section: Verse 2}
The [G]kingdom of this [D]world
is be[A]come the kingdom of our [D]Lord,
and of His [G]Christ, and of His [A]Christ;
and He shall [D]reign for ever and [A]ever,
and He shall [D]reign for [G]ever and [A7]ever.

{section: Verse 3}
King of [D]kings, for ever and ever, Halle[A]lujah! Hallelujah!
And Lord of [D]lords, for ever and ever, Halle[A]lujah! Hallelujah!
And He shall [D]reign for ever and [G]ever,
King of [D]kings and [A7]Lord of [D]lords.

{section: Chorus}
[D]Hallelujah! [A]Hallelujah!
[D]Hallelujah! [G]Halle[A7]lu[D]jah!`,
    "Words: Charles Jennens (1700–1773), compiled from the King James Bible (Revelation 19:6, 11:15, 19:16); music: George Frideric Handel (1685–1759), Messiah, 1741 (first performed 1742). Complete chorus text, repetitions condensed. Source: https://en.wikisource.org/wiki/Bible_(King_James)/Revelation ; https://en.wikipedia.org/wiki/Messiah_Part_II",
  ],
  [
    "gaudeamus-igitur",
    "Gaudeamus igitur",
    "C",
    100,
    `{section: Verse 1}
[C]Gaudeamus [G]igitur,
[C]iuvenes dum [G]sumus!
[C]Gaudeamus [G]igitur,
[C]iuvenes dum [G7]su[C]mus!
Post iu[G7]cundam iuven[C]tutem,
post mo[G7]lestam senec[C]tutem
[F]nos ha[C]bebit [G7]humus,
[F]nos ha[C]bebit [G7]hu[C]mus.

{section: Verse 2}
[C]Ubi sunt, qui [G]ante nos
[C]in mundo fu[G]ere?
[C]Ubi sunt, qui [G]ante nos
[C]in mundo [G7]fu[C]ere?
Vadite [G7]ad su[C]peros,
transite [G7]ad in[C]feros,
[F]ubi [C]iam fu[G7]ere,
[F]ubi [C]iam [G7]fu[C]ere.

{section: Verse 3}
[C]Vita nostra [G]brevis est,
[C]brevi fini[G]etur.
[C]Vita nostra [G]brevis est,
[C]brevi fini[G7]e[C]tur.
Venit [G7]mors ve[C]lociter,
rapit [G7]nos a[C]trociter,
[F]nemini [C]parce[G7]tur,
[F]nemini [C]par[G7]ce[C]tur.

{section: Verse 4}
[C]Vivat Aca[G]demia,
[C]vivant profes[G]sores!
[C]Vivat Aca[G]demia,
[C]vivant pro[G7]fes[C]sores!
Vivat [G7]membrum quod[C]libet,
vivant [G7]membra quae[C]libet,
[F]semper [C]sint in [G7]flore,
[F]semper [C]sint in [G7]flo[C]re!`,
    "Words: traditional Latin student song, in the version published by Christian Wilhelm Kindleben (1748–1785), Studentenlieder, 1781; music: traditional, 18th century. Verses 1–4 of the original. Source: https://en.wikipedia.org/wiki/Gaudeamus_igitur",
  ],
  [
    "la-golondrina",
    "La golondrina",
    "D",
    72,
    `{section: Verse 1}
¿A [D]dónde irá ve[A7]loz y fati[D]gada
la golon[G]drina que de a[D]quí se [A7]va?
Qui[D]zá en el viento se [A7]hallará an[D]gustiada
bus[G]cando abrigo y [A7]no lo encontra[D]rá.

{section: Verse 2}
Junto a mi [D]lecho le pon[A7]dré su [D]nido
en donde [G]pueda la es[D]tación pa[A7]sar;
tam[D]bién yo estoy en la es[A7]tación per[D]dido.
¡Oh, cielo [G]santo!, y sin po[A7]der vo[D]lar.

{section: Verse 3}
De[D]jé también mi [A7]patria idola[D]trada,
esa man[G]sión que me mi[D]ró na[A7]cer;
mi [D]vida es hoy e[A7]rrante y an[D]gustiada,
y ya no [G]puedo a mi man[A7]sión vol[D]ver.

{section: Verse 4}
Ave que[D]rida, amada [A7]pere[D]grina,
mi cora[G]zón al tuyo es[D]tre[A7]charé,
oi[D]ré tus cantos, [A7]tierna golon[D]drina,
recorda[G]ré mi patria y [A7]llora[D]ré.`,
    "Words: attributed to Niceto de Zamacois (1820–1885), after a poem ascribed to Aben Humeya; music: Narciso Serradell Sevilla (1843–1910), 1862. Complete text as attributed to Serradell. Source: https://es.wikipedia.org/wiki/La_golondrina_(canción)",
  ],
  [
    "barbara-allen",
    "Barbara Allen",
    "G",
    100,
    `{section: Verse 1}
It [G]was in and about the [C]Martinmas [G]time,
When the [Em]green leaves [D]were a [G]falling,
That Sir [G]John Græme, in the [C]West [G]Country,
Fell in [Em]love with [D]Barbara [G]Allan.
He [G]sent his men down [C]through the [G]town,
To the [Em]place where [D]she was [G]dwelling:
'O [G]haste and come to my [C]master [G]dear,
Gin [Em]ye be [D]Barbara [G]Allan.'

{section: Verse 2}
O [G]hooly, hooly [C]rose she [G]up,
To the [Em]place where [D]he was [G]lying,
And [G]when she drew the [C]curtain [G]by,
'Young [Em]man, I [D]think you're [G]dying.'
'O it's [G]I'm sick, and very, [C]very [G]sick,
And 'tis [Em]a' for [D]Barbara [G]Allan:'
'O the [G]better for me ye's [C]never [G]be,
Tho your [Em]heart's blood [D]were a [G]spilling.'

{section: Verse 3}
'O [G]dinna ye mind, young [C]man,' said [G]she,
'When ye [Em]was in the [D]tavern a [G]drinking,
That ye [G]made the healths gae [C]round and [G]round,
And [Em]slighted [D]Barbara [G]Allan?'
He [G]turnd his face [C]unto the [G]wall,
And [Em]death was [D]with him [G]dealing:
'A[G]dieu, adieu, my [C]dear friends [G]all,
And be [Em]kind to [D]Barbara [G]Allan.'

{section: Verse 4}
She [G]had not gane a [C]mile but [G]twa,
When she [Em]heard the [D]dead-bell [G]ringing,
And [G]every jow that the [C]dead-bell [G]geid,
It cry'd, [Em]Woe to [D]Barbara [G]Allan!
'O [G]mother, mother, [C]make my [G]bed!
O [Em]make it [D]saft and [G]narrow!
Since [G]my love died for [C]me to-[G]day,
I'll [Em]die for [D]him to-[G]morrow.'`,
    "Traditional Scottish ballad (Child 84A), printed in Allan Ramsay's Tea-Table Miscellany (1740) and in Francis James Child (1825–1896), The English and Scottish Popular Ballads, 1882–98. Stanzas 1–6, 8 and 9 of version A. Source: https://en.wikisource.org/wiki/The_English_and_Scottish_Popular_Ballads/Part_4/Chapter_84",
  ],
  [
    "early-one-morning",
    "Early One Morning",
    "G",
    100,
    `{section: Verse 1}
[G]Early one morning,
[D7]Just as the sun was [G]rising,
I [G]heard a maiden [C]sing,
[G]In the [D7]valley be[G]low.

{section: Refrain}
O, [G]don't de[C]ceive me,
O, [G]never [D]leave me,
How [G]could you [C]use
A [G]poor [D7]maiden [G]so?

{section: Verse 2}
Re[G]member the vows,
[D7]That you made to your [G]Mary,
Re[G]member the [C]bower,
[G]Where you [D7]vowed to be [G]true,

{section: Refrain}
O, [G]don't de[C]ceive me,
O, [G]never [D]leave me,
How [G]could you [C]use
A [G]poor [D7]maiden [G]so?

{section: Verse 3}
[G]Gay is the garland,
And [D7]fresh are the [G]roses,
I've [G]culled from the [C]garden,
To [G]place up[D7]on thy [G]brow.

{section: Refrain}
O, [G]don't de[C]ceive me,
O, [G]never [D]leave me,
How [G]could you [C]use
A [G]poor [D7]maiden [G]so?

{section: Verse 4}
[G]Thus sang the poor maiden,
Her [D7]sorrows be[G]wailing,
Thus [G]sang the poor [C]maid,
[G]In the [D7]valley be[G]low.

{section: Refrain}
O, [G]don't de[C]ceive me,
O, [G]never [D]leave me,
How [G]could you [C]use
A [G]poor [D7]maiden [G]so?`,
    "Traditional English song, words anonymous, in print from 1787; melody first printed by William Chappell (1809–1888) in National English Airs, c. 1855–59. Four stanzas and refrain. Source: https://en.wikisource.org/wiki/Early_One_Morning_(Anonymous) ; https://en.wikipedia.org/wiki/Early_One_Morning",
  ],
  [
    "last-rose-summer",
    "The Last Rose of Summer",
    "C",
    72,
    `{section: Verse 1}
'Tis the [C]last rose of [F]summer, left [C]blooming a[G7]lone;
All her [C]lovely com[F]panions are [C]faded [G7]and [C]gone;
No [C]flower of her [F]kindred, no [C]rose-bud is [Am]nigh,
To re[F]flect back her [C]blushes, or [G7]give sigh for [C]sigh.

{section: Verse 2}
I'll not [C]leave thee, thou [F]lone one! to [C]pine on the [G7]stem;
Since the [C]lovely are [F]sleeping, go, [C]sleep thou [G7]with [C]them.
Thus [C]kindly I [F]scatter thy [C]leaves o'er the [Am]bed
Where thy [F]mates of the [C]garden lie [G7]scentless and [C]dead.

{section: Verse 3}
So [C]soon may I [F]follow, when [C]friendships de[G7]cay,
And from [C]Love's shining [F]circle the [C]gems drop [G7]a[C]way.
When [C]true hearts lie [F]withered, and [C]fond ones are [Am]flown,
O! who [F]would in[C]habit this [G7]bleak world a[C]lone?`,
    "Words: Thomas Moore (1779–1852), written 1805, published 1813 in A Selection of Irish Melodies, vol. 5; air: Aisling an Óigfhear (The Young Man's Dream), arranged by John Andrew Stevenson (1761–1833). Complete three stanzas. Source: https://en.wikisource.org/wiki/Poems_That_Every_Child_Should_Know/The_Last_Rose_of_Summer",
  ],
  [
    "believe-me",
    "Believe Me, If All Those Endearing Young Charms",
    "D",
    90,
    `{section: Verse 1}
Be[D]lieve me, if all those en[G]dearing young [D]charms,
Which I gaze on so [Em]fondly to-[A7]day,
Were to [D]change by to-morrow, and [G]fleet in my [D]arms,
Like [G]fairy-gifts, [A7]fading a[D]way!
Thou wouldst [A7]still be ador'd, as this [D]moment thou art,
Let thy [Em]loveliness [A7]fade as it [D]will,
And, a[D]round the dear ruin, each [G]wish of my [D]heart
Would en[G]twine itself [A7]verdantly [D]still!

{section: Verse 2}
It is [D]not, while beauty and [G]youth are thine [D]own,
And thy cheeks unpro[Em]fan'd by a [A7]tear,
That the [D]fervour and faith of a [G]soul can be [D]known,
To [G]which time will but [A7]make thee more [D]dear!
Oh! the [A7]heart that has truly lov'd, [D]never forgets,
But as [Em]truly loves [A7]on to the [D]close,
As the [D]sun-flower turns on her [G]god, when he [D]sets,
The same [G]look which she [A7]turn'd when he [D]rose!`,
    "Words: Thomas Moore (1779–1852), A Selection of Irish Melodies, 1808; air: traditional (My Lodging Is on the Cold Ground), arranged by John Andrew Stevenson (1761–1833). Complete two stanzas (scan's OCR 'riot' corrected to 'not'). Source: https://en.wikisource.org/wiki/Irish_Melodies/Believe_me,_if_all_those_endearing_young_charms",
  ],
  [
    "oft-stilly-night",
    "Oft, in the Stilly Night",
    "G",
    70,
    `{section: Verse 1}
Oft [G]in the stilly [D]night
Ere [G]slumber's chain has [D]bound me,
Fond [G]Memory brings the [C]light
Of [G]other days a[D7]round [G]me:
The [Em]smiles, the [C]tears
Of [G]boyhood's [D]years,
The [G]words of love then [D]spoken;
The [Em]eyes that [C]shone,
Now [G]dimmed and [D]gone,
The [G]cheerful hearts now [D]broken!

{section: Refrain}
Thus [G]in the stilly [D]night
Ere [G]slumber's chain has [D]bound me,
Sad [G]Memory brings the [C]light
Of [G]other days a[D7]round [G]me.

{section: Verse 2}
When [G]I remember [D]all
The [G]friends so link'd to[D]gether
I've [G]seen around me [C]fall
Like [G]leaves in [D7]wintry [G]weather,
I [Em]feel like [C]one
Who [G]treads a[D]lone
Some [G]banquet-hall de[D]serted,
Whose [Em]lights are [C]fled,
Whose [G]garlands [D]dead,
And [G]all but he de[D]parted!

{section: Refrain}
Thus [G]in the stilly [D]night
Ere [G]slumber's chain has [D]bound me,
Sad [G]Memory brings the [C]light
Of [G]other days a[D7]round [G]me.`,
    "Words: Thomas Moore (1779–1852), National Airs, 1818 (also known as The Light of Other Days); air: Scottish, arranged by John Andrew Stevenson (1761–1833). Complete two stanzas. Source: https://en.wikisource.org/wiki/Poems_That_Every_Child_Should_Know/The_Light_of_Other_Days",
  ],
  [
    "harp-tara",
    "The Harp That Once Through Tara's Halls",
    "G",
    80,
    `{section: Verse 1}
The [G]harp that once, through [C]Tara's [G]halls,
The [Em]soul of [Am]music [D]shed,
Now [G]hangs as mute on [C]Tara's [G]walls
As [C]if that [D7]soul were [G]fled.
So [G]sleeps the pride of [Em]former [D]days,
So [G]glory's thrill is [D]o'er,
And [G]hearts, that once beat [C]high for [G]praise,
Now [C]feel that [D7]pulse no [G]more!

{section: Verse 2}
No [G]more to chiefs and [C]ladies [G]bright
The [Em]harp of [Am]Tara [D]swells;
The [G]chord, alone, that [C]breaks at [G]night,
Its [C]tale of [D7]ruin [G]tells.
Thus [G]Freedom now so [Em]seldom [D]wakes,
The [G]only throb she [D]gives,
Is [G]when some heart in[C]dignant [G]breaks,
To [C]shew that [D7]still she [G]lives!`,
    "Words: Thomas Moore (1779–1852), A Selection of Irish Melodies, 1808; air: Gramachree, arranged by John Andrew Stevenson (1761–1833). Complete two stanzas (scan's OCR 'Arid' corrected to 'And'). Source: https://en.wikisource.org/wiki/Irish_Melodies/The_harp_that_once_through_Tara%27s_halls",
  ],
  [
    "ye-banks-braes",
    "Ye Banks and Braes o' Bonnie Doon",
    "G",
    90,
    `{section: Verse 1}
Ye [G]banks and braes o' [C]bonnie [G]Doon,
How [G]can ye bloom sae [Em]fresh and [D]fair!
How [G]can ye chant, ye [C]little [G]birds,
And [Em]I sae [C]weary, [D7]fu' o' [G]care.
Ye'll [G]break my heart, ye [Em]little [D]birds,
That [G]wanton thro' the [Em]flow'ry [D]thorn;
Ye [G]mind me o' de[C]parted [G]joys,
De[Em]parted [C]never [D7]to re[G]turn.

{section: Verse 2}
Oft [G]hae I roam'd by [C]bonnie [G]Doon,
To [G]see the rose and [Em]woodbine [D]twine;
Whar [G]ilka bird sang [C]o' its [G]love,
And [Em]fondly [C]sae did [D7]I o' [G]mine.
Wi' [G]lightsome heart I [Em]pu'd a [D]rose,
Fu' [G]sweet upon its [Em]thorny [D]tree;
And [G]my fause love has [C]stown the [G]rose,
But [Em]ah! he [C]left the [D7]thorn wi' [G]me.`,
    "Words: Robert Burns (1759–1796), third version of The Banks o' Doon, 1791, published in The Scots Musical Museum; air: The Caledonian Hunt's Delight. Complete text, as printed in the chapbook My Bonnie Mary (1815–25). Source: https://en.wikisource.org/wiki/My_Bonnie_Mary_(1815-1825)/Ye_Banks_and_Braes",
  ],
  [
    "red-red-rose",
    "A Red, Red Rose",
    "G",
    84,
    `{section: Verse 1}
O, my [G]luve's like a [C]red, red [G]rose,
That's [Em]newly [Am]sprung in [D]June:
O, my [G]luve's like the [C]melo[G]die
That's [Em]sweetly [D7]play'd in [G]tune.

{section: Verse 2}
As [G]fair art thou, my [C]bonie [G]lass,
So [Em]deep in [Am]luve am [D]I:
And [G]I will luve thee [C]still, my [G]dear,
Till [Em]a' the [D7]seas gang [G]dry.

{section: Verse 3}
Till [G]a' the seas gang [C]dry, my [G]dear,
And the [Em]rocks melt [Am]wi' the [D]sun:
I will [G]luve thee still, my [C]dear,
While the [Em]sands o' [D7]life shall [G]run.

{section: Verse 4}
And [G]fare thee weel, my [C]only [G]luve,
And [Em]fare thee [Am]weel a[D]while!
And [G]I will come a[C]gain, my [G]luve,
Tho' it [Em]were ten [D7]thousand [G]mile.`,
    "Words: Robert Burns (1759–1796), 1794, after traditional sources; air: Wishaw's Favourite (now usually sung to Low Down in the Broom). Complete four stanzas. Source: https://en.wikisource.org/wiki/The_Poetical_Works_of_Robert_Burns/A_red,_red_Rose",
  ],
  [
    "comin-thro-rye",
    "Comin' Thro' the Rye",
    "G",
    100,
    `{section: Verse 1}
[G]Gin a body meet a body
[D7]Comin' through the [G]rye,
[G]Gin a body kiss a body,
[D7]Need a body [G]cry?

{section: Refrain}
[C]Every lassie has her [G]laddie,
[Em]Nane, they say, ha'e [D]I!
Yet [G]a' the lads they [C]smile at me,
When [G]comin' [D7]through the [G]rye.

{section: Verse 2}
A[G]mang the train there [D7]is a swain
I [G]dearly lo'e my[C]sell;
But [G]whaur his hame, or [D7]what his name,
I [G]dinna [D7]care to [G]tell.

{section: Verse 3}
[G]Gin a body meet a body,
[D7]Comin' frae the [G]town,
[G]Gin a body greet a body,
[D7]Need a body [G]frown?

{section: Refrain}
[C]Every lassie has her [G]laddie,
[Em]Nane, they say, ha'e [D]I!
Yet [G]a' the lads they [C]smile at me,
When [G]comin' [D7]through the [G]rye.`,
    "Words: anonymous, attributed to Robert Burns (1759–1796) after a traditional song; this is the 'modern theatrical version' printed in The Book of Scottish Song, ed. Alexander Whitelaw, 1843. Complete text (repeated stanza omitted). Source: https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Comin%27_thro%27_the_rye_2",
  ],
  [
    "afton-water",
    "Flow Gently, Sweet Afton",
    "G",
    96,
    `{section: Verse 1}
Flow [G]gently, sweet [C]Afton, a[G]mong thy green [D]braes,
Flow [G]gently, I'll [C]sing thee a [G]song [D7]in thy [G]praise;
My [Em]Mary's a[C]sleep by thy [G]murmuring [D]stream,
Flow [G]gently, sweet [C]Afton, dis[G]turb [D7]not her [G]dream.

{section: Verse 2}
Thou [G]stock-dove whose [C]echo re[G]sounds thro' the [D]glen,
Ye [G]wild whistling [C]blackbirds in [G]yon [D7]thorny [G]den,
Thou [Em]green-crested [C]lapwing, thy [G]screaming for[D]bear,
I [G]charge you dis[C]turb not my [G]slum[D7]bering [G]fair.

{section: Verse 3}
How [G]pleasant thy [C]banks and green [G]valleys be[D]low,
Where [G]wild in the [C]woodlands the [G]prim[D7]roses [G]blow;
There [Em]oft as mild [C]ev'ning weeps [G]over the [D]lea,
The [G]sweet-scented [C]birk shades my [G]Mary [D7]and [G]me.

{section: Verse 4}
Flow [G]gently, sweet [C]Afton, a[G]mong thy green [D]braes,
Flow [G]gently, sweet [C]river, the [G]theme [D7]of my [G]lays;
My [Em]Mary's a[C]sleep by thy [G]murmuring [D]stream,
Flow [G]gently, sweet [C]Afton, dis[G]turb [D7]not her [G]dream.`,
    "Words: Robert Burns (1759–1796), Afton Water, 1791, published in The Scots Musical Museum, 1792; air: traditional (usually sung to a 19th-century melody). Stanzas 1, 2, 4 and 6 of the original. Source: https://en.wikisource.org/wiki/The_Poetical_Works_of_Robert_Burns/Afton_Water",
  ],
  [
    "bonnie-dundee",
    "Bonnie Dundee",
    "G",
    112,
    `{section: Verse 1}
To the [G]Lords of Convention 'twas [C]Clavers who [G]spoke,
'Ere the [Em]King's crown shall fall there are [A7]crowns to be [D]broke;
So let [G]each Cavalier who loves [C]honour and [G]me,
Come [C]follow the [G]bonnet of [D7]Bonnie Dun[G]dee.

{section: Chorus}
Come [G]fill up my cup, come [C]fill up my [G]can,
Come [Em]saddle your horses, and [A7]call up your [D]men;
Come [G]open the West Port and [C]let me gae [G]free,
And it's [C]room for the [G]bonnets of [D7]Bonnie Dun[G]dee!

{section: Verse 2}
Dun[G]dee he is mounted, he [C]rides up the [G]street,
The [Em]bells are rung backward, the [A7]drums they are [D]beat;
But the [G]Provost, douce man, said, "Just [C]e'en let him [G]be,
The [C]Gude Town is [G]weel quit of [D7]that De'il Dun[G]dee."

{section: Chorus}
Come [G]fill up my cup, come [C]fill up my [G]can,
Come [Em]saddle your horses, and [A7]call up your [D]men;
Come [G]open the West Port and [C]let me gae [G]free,
And it's [C]room for the [G]bonnets of [D7]Bonnie Dun[G]dee!

{section: Verse 3}
"There are [G]hills beyond Pentland and [C]lands beyond [G]Forth,
If there's [Em]lords in the Lowlands, there's [A7]chiefs in the [D]North;
There are [G]wild Duniwassals three [C]thousand times [G]three,
Will cry [C]high! for the [G]bonnet of [D7]Bonnie Dun[G]dee.

{section: Chorus}
Come [G]fill up my cup, come [C]fill up my [G]can,
Come [Em]saddle your horses, and [A7]call up your [D]men;
Come [G]open the West Port and [C]let me gae [G]free,
And it's [C]room for the [G]bonnets of [D7]Bonnie Dun[G]dee!

{section: Verse 4}
"A[G]way to the hills, to the [C]caves, to the [G]rocks
Ere I [Em]own an usurper, I'll [A7]couch with the [D]fox;
And [G]tremble, false Whigs, in the [C]midst of your [G]glee,
You have [C]not seen the [G]last of my [D7]bonnet and [G]me!"

{section: Chorus}
Come [G]fill up my cup, come [C]fill up my [G]can,
Come [Em]saddle your horses, and [A7]call up your [D]men;
Come [G]open the West Port and [C]let me gae [G]free,
And it's [C]room for the [G]bonnets of [D7]Bonnie Dun[G]dee!`,
    "Words: Sir Walter Scott (1771–1832), written 1825, first published in The Christmas Box (1828–29) and in The Doom of Devorgoil (1830); text from Lockhart's edition of Scott's Poetical Works (1833–34); air: traditional Scots. Stanzas 1, 2, 8 and 10 with refrain, the usual sung selection. Source: https://en.wikipedia.org/wiki/Bonnie_Dundee",
  ],
  [
    "blue-bells-scotland",
    "The Blue Bells of Scotland",
    "G",
    92,
    `{section: Verse 1}
Oh [G]where! and oh [D]where! is your [G]Highland laddie [C]gone?
He's [G]gone to fight the [Em]French for King [D]George upon the [G]throne;
And it's [C]oh! in my [G]heart how I [D7]wish him safe at [G]home.

{section: Verse 2}
Oh [G]where! and oh [D]where! does your [G]Highland laddie [C]dwell?
He [G]dwells in merry [Em]Scotland at the [D]sign of the Blue[G]bell;
And it's [C]oh! in my [G]heart that I [D7]love my laddie [G]well.`,
    "Words: Dorothea (Dora) Jordan (1761–1816), c. 1800, to a traditional Scottish air. Both stanzas as printed in Poems That Every Child Should Know, ed. Mary E. Burt, 1904. Source: https://en.wikisource.org/wiki/Poems_That_Every_Child_Should_Know/The_Bluebell_of_Scotland",
  ],
  [
    "will-ye-no-come-back",
    "Will Ye No Come Back Again?",
    "G",
    80,
    `{section: Verse 1}
[G]Bonnie Charlie's [C]now a[G]wa',
Safely owre the [D]friendly [G]main;
[G]Mony a heart will [C]break in [G]twa,
Should he no' come [D7]back a[G]gain.

{section: Chorus}
Will ye [C]no come back a[G]gain?
Will ye [Em]no come [D]back a[G]gain?
Better [C]lo'ed ye [G]canna be,
Will ye [Em]no come [D7]back a[G]gain?

{section: Verse 2}
[G]Ye trusted in your [C]Hieland [G]men,
They trusted you, dear [D]Char[G]lie;
They [G]kent you hiding [C]in the [G]glen,
Your cleadin' was but [D7]bare[G]ly.

{section: Chorus}
Will ye [C]no come back a[G]gain?
Will ye [Em]no come [D]back a[G]gain?
Better [C]lo'ed ye [G]canna be,
Will ye [Em]no come [D7]back a[G]gain?

{section: Verse 3}
We [G]watched you in the [C]gloamin' [G]hour,
We watched thee in the [D]mornin' [G]grey;
Tho' [G]thirty thousand [C]pounds they'd [G]gie,
Oh, there was nane that [D7]wad be[G]tray.

{section: Chorus}
Will ye [C]no come back a[G]gain?
Will ye [Em]no come [D]back a[G]gain?
Better [C]lo'ed ye [G]canna be,
Will ye [Em]no come [D7]back a[G]gain?`,
    "Words: Carolina Oliphant, Lady Nairne (1766–1845), published posthumously in the 19th century; air: traditional Scots. Verses 1–3 and chorus. Source: https://musicanet.org/robokopp/scottish/bonniech.htm",
  ],
  [
    "kathleen-mavourneen",
    "Kathleen Mavourneen",
    "G",
    72,
    `{section: Verse 1}
Kathleen ma[G]vourneen! the gray dawn is [C]break[G]ing,
The horn of the [Em]hunter is [A7]heard on the [D]hill,
The [G]lark from her light wing the [C]bright dew is [G]shaking,
Kathleen ma[Em]vourneen, what [D7]slumbering [G]still?

{section: Chorus}
Oh! hast thou for[C]gotten how [G]soon we must sever?
Oh! hast thou for[Em]gotten this [A7]day we must [D]part,
It may [G]be for years, and it [C]may be for[G]ever,
Oh! [C]why art thou [G]silent thou [D7]voice of my [G]heart?
It may [G]be for years, and it [C]may be for[G]ever,
Then [C]why art thou [G]silent Kathleen [D7]ma[G]vourneen?

{section: Verse 2}
Kathleen ma[G]vourneen, awake from thy [C]slum[G]bers,
The blue mountains [Em]glow in the [A7]sun's golden [D]light,
Ah! [G]where is the spell that once [C]hung on thy [G]numbers,
Arise in thy [Em]beauty, Thou [D7]star of my [G]night,
Arise in thy [Em]beauty, Thou [D7]star of my [G]night.

{section: Chorus}
Ma[G]vourneen, mavourneen, my [C]sad tears are [G]falling,
To think that from [Em]Erin and [A7]thee I must [D]part,
It may [G]be for years, and it [C]may be for[G]ever,
Then [C]why art thou [G]silent, thou [D7]voice of my [G]heart?
It may [G]be for years, and it [C]may be for[G]ever,
Then [C]why art thou [G]silent, thou [D7]voice of my [G]heart?`,
    "Words: Mrs Crawford (first name variously given as Julia, Louisa or Marion; active 1830s), 1837; music: Frederick Nicholls Crouch (1808–1896), 1837. Complete two verses with their choruses. Source: https://en.wikisource.org/wiki/Kathleen_Mavourneen ; https://en.wikipedia.org/wiki/Kathleen_Mavourneen",
  ],
  [
    "charlie-darling",
    "Charlie Is My Darling",
    "Em",
    108,
    `{section: Chorus}
O! [Em]Charlie is my darling, my [D]darling, my [Em]darling;
O! [Em]Charlie is my [G]darling, the [D]young cheva[Em]lier.

{section: Verse 1}
'Twas [Em]on a Monday morning, right [D]early in the [Em]year,
When [Em]Charlie came to [G]our town, the [D]young cheva[Em]lier.

{section: Chorus}
O! [Em]Charlie is my darling, my [D]darling, my [Em]darling;
O! [Em]Charlie is my [G]darling, the [D]young cheva[Em]lier.

{section: Verse 2}
As [Em]he came marching up the street, the [D]pipes played loud and [Em]clear,
And [Em]a' the folk came [G]running out to [D]meet the cheva[Em]lier.

{section: Chorus}
O! [Em]Charlie is my darling, my [D]darling, my [Em]darling;
O! [Em]Charlie is my [G]darling, the [D]young cheva[Em]lier.

{section: Verse 3}
Wi' [Em]Highland bonnets on their heads, and [D]claymores bright and [Em]clear,
They [Em]came to fight for [G]Scotland's right, and the [D]young cheva[Em]lier.

{section: Chorus}
O! [Em]Charlie is my darling, my [D]darling, my [Em]darling;
O! [Em]Charlie is my [G]darling, the [D]young cheva[Em]lier.`,
    "Words: Carolina Oliphant, Lady Nairne (1766–1845) (also attributed to James Hogg, 1770–1835), early 19th century; music: traditional Scottish air. Chorus and verses 1–3 of five. Source: https://en.wikisource.org/wiki/Fugitive_Poetry._1600%E2%80%931878/Charlie_is_my_Darling ; https://en.wikipedia.org/wiki/Charlie_Is_My_Darling_(song)",
  ],
  [
    "john-anderson",
    "John Anderson, My Jo",
    "Am",
    72,
    `{section: Verse 1}
[Am]John Anderson, my [G]jo, John,
When [Am]we were first ac[E7]quent;
Your [Am]locks were like the [C]raven,
Your [G]bonnie brow was [E7]brent;
But [Am]now your brow is [C]bald, John,
Your [G]locks are like the [Em]snow;
But [Am]blessings on your [C]frosty pow,
[Am]John [E7]Anderson, my [Am]jo.

{section: Verse 2}
[Am]John Anderson, my [G]jo, John,
We [Am]clamb the hill the[E7]gither,
And [Am]mony a canty [C]day, John,
We've [G]had wi' ane an[E7]ither;
Now [Am]we maun totter [C]down, John,
But [G]hand in hand we'll [Em]go,
And [Am]sleep thegither [C]at the foot,
[Am]John [E7]Anderson, my [Am]jo.`,
    "Words: Robert Burns (1759–1796), written 1789 for The Scots Musical Museum; music: traditional Scottish air. Both stanzas of Burns's song. Source: https://en.wikisource.org/wiki/Poems_That_Every_Child_Should_Know/John_Anderson ; https://en.wikisource.org/wiki/John_Anderson_My_Jo_(Burns)",
  ],
  [
    "rowan-tree",
    "The Rowan Tree",
    "G",
    84,
    `{section: Verse 1}
Oh, [G]Rowan tree! Oh, [C]Rowan tree! thou'lt [G]aye be dear to [D]me,
In[G]twined thou art wi' [C]mony ties, o' [G]hame and [D]in[G]fancy;
Thy [G]leaves were aye the [C]first o' spring, thy [G]flow'rs the simmer's [D]pride,
There [G]was nae sic a [C]bonnie tree, in [G]a' the [D]countrie [G]side.
Oh, [G]Rowan tree! Oh, [C]Rowan [D]tree!

{section: Verse 2}
How [G]fair wert thou in [C]simmer time, wi' [G]a' thy clusters [D]white,
How [G]rich and gay thy [C]autumn dress, wi' [G]berries [D]red and [G]bright,
We [G]sat aneath thy [C]spreading shade, the [G]bairnies round thee [D]ran;
They [G]pu'd thy bonnie [C]berries red, and [G]necklaces [D]they [G]strang.
Oh, [G]Rowan tree! Oh, [C]Rowan [D]tree!

{section: Verse 3}
On [G]thy fair stem were [C]mony names, which [G]now nae mair I [D]see,
But [G]they're engraven [C]on my heart, for[G]got they [D]ne'er can [G]be!
My [G]mother! oh! I [C]see her still, she [G]smil'd our sports to [D]see;
Wi' [G]little Jeanie [C]on her lap, wi' [G]Jamie [D]at her [G]knee!
Oh, [G]Rowan tree! Oh, [C]Rowan [D]tree!`,
    "Words: Carolina Oliphant, Lady Nairne (1766–1845); music: traditional Scottish air. Printed in The Book of Scottish Song (1843), ed. Alexander Whitelaw. Verses 1–3 of four. Source: https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/The_Rowan_Tree ; https://en.wikipedia.org/wiki/The_Rowan_Tree",
  ],
  [
    "lark-clear-air",
    "The Lark in the Clear Air",
    "D",
    80,
    `{section: Verse 1}
[D]Dear thoughts are in my [G]mind, and my [D]soul soars en[A]chanted
As I [D]hear the sweet lark [G]sing in the [A]clear air of the [D]day,
For a [D]tender beaming [G]smile to my [D]hope has been [A]granted,
And to[D]morrow she shall [G]hear all my [A]fond heart would [D]say.

{section: Verse 2}
I shall [D]tell her all my [G]love, all my [D]soul's ado[A]ration,
And I [D]think she will hear and [G]will not [A]say me [D]nay.
It is [D]this that gives my [G]soul all its [D]joyous e[A]lation,
As I [D]hear the sweet lark [G]sing in the [A]clear air of the [D]day.`,
    "Words: Sir Samuel Ferguson (1810–1886), mid-19th century; music: traditional Irish air. Both stanzas. Source: https://www.lieder.net/lieder/get_text.html?TextId=5571",
  ],
  [
    "rising-moon",
    "The Rising of the Moon",
    "G",
    104,
    `{section: Verse 1}
"Oh, [G]then! tell me, Shawn O'[C]Ferrall,
Tell me [G]why you hurry [D]so?"
"Hush, ma [G]bouchal, hush and [C]listen;"
And his [G]cheeks were [D]all a[G]glow.
"I bear [G]ordhers from the [C]captain:
Get you [G]ready, quick and [D]soon;
For the [G]pikes must be to[C]gether
At the [G]risin' [D]of the [G]moon."

{section: Verse 2}
"Oh, [G]then! tell me, Shawn O'[C]Ferrall,
Where the [G]gatherin' is to [D]be?"
"In the [G]ould spot by the [C]river,
Right well [G]known to [D]you and [G]me.
One word [G]more—for signal [C]token,
Whistle [G]up the marchin' [D]tune,
With your [G]pike upon your [C]shoulder
By the [G]risin' [D]of the [G]moon."

{section: Verse 3}
Out from [G]many a mud-wall [C]cabin,
Eyes were [G]watching through that [D]night:
Many a [G]manly chest was [C]throbbing
For the [G]blessed [D]warning [G]light.
Murmurs [G]passed along the [C]valley,
Like the [G]banshee's lonely [D]croon,
And a [G]thousand blades were [C]flashing,
At the [G]risin' [D]of the [G]moon.

{section: Verse 4}
Well, they [G]fought for poor old [C]Ireland,
And full [G]bitter was their [D]fate.
(Oh! what [G]glorious pride and [C]sorrow
Fill the [G]name of [D]Ninety-[G]eight!)
Yet, thank [G]God, e'en still are [C]beating
Hearts in [G]manhood's burning [D]moon,
Who would [G]follow in their [C]footsteps
At the [G]risin' [D]of the [G]moon!`,
    'Words: John Keegan Casey ("Leo", 1846–1870), A Wreath of Shamrocks, 1866–67; air: The Wearing of the Green (traditional Irish). Verses 1, 2, 3 and 5 of the original. Source: https://en.wikisource.org/wiki/Pieces_People_Ask_For/At_the_Rising_of_the_Moon ; https://en.wikipedia.org/wiki/The_Rising_of_the_Moon',
  ],
  [
    "wearing-green",
    "The Wearing of the Green",
    "G",
    100,
    `{section: Verse 1}
O [G]Paddy dear, and [C]did you hear the [G]news that's going [D]round?
The [G]shamrock is for[C]bid by law to [G]grow on [D]Irish [G]ground;
St [G]Patrick's Day no [C]more we'll keep, his [G]colours can't be [D]seen,
For [G]there's a bloody [C]law again the [G]wearing [D]of the [G]green.
I [G]met with Napper [C]Tandy, and he [G]took me by the [D]hand,
And he [G]said, "How's poor old [C]Ireland, and [G]how does [D]she [G]stand?"
She's the [G]most distressful [C]country that [G]ever yet was [D]seen,
They are [G]hanging men and [C]women for the [G]wearing [D]of the [G]green.

{section: Verse 2}
O [G]if the colour [C]we must wear is [G]England's cruel [D]red,
Sure [G]Ireland's sons will [C]ne'er forget the [G]blood that [D]they have [G]shed.
You may [G]take the shamrock [C]from your hat and [G]cast it on the [D]sod,
But 'twill [G]take root and [C]flourish there, though [G]under [D]foot 'tis [G]trod.
When [G]law can stop the [C]blades of grass from [G]growing as they [D]grow,
And when the [G]leaves in summer-[C]time their verdure [G]dare not [D]show,
Then [G]I will change the [C]colour that I [G]wear in my cau[D]been,
But [G]till that day, please [C]God, I'll stick to [G]wearing [D]of the [G]green.

{section: Verse 3}
But [G]if at last our [C]colour should be [G]torn from Ireland's [D]heart,
Her [G]sons with shame and [C]sorrow from the [G]dear old [D]isle will [G]part;
I've [G]heard a whisper [C]of a country that [G]lies beyond the [D]sea,
Where [G]rich and poor stand [C]equal in the [G]light of [D]freedom's [G]day.
O [G]Erin, must we [C]leave you, driven [G]by a tyrant's [D]hand?
Must we [G]ask a mother's [C]blessing from a [G]strange and [D]distant [G]land?
Where the [G]cruel cross of [C]England shall [G]nevermore be [D]seen,
And [G]where, please God, we'll [C]live and die still [G]wearing [D]of the [G]green.`,
    "Words: Dion Boucicault (1820–1890), from the play Arrah-na-Pogue, 1864, after a Dublin street ballad of c. 1798; music: traditional Irish air. All three of Boucicault's verses, as printed in H. Halliday Sparling, Irish Minstrelsy (1888). Source: https://archive.org/download/irishminstrelsyb00spar/irishminstrelsyb00spar_djvu.txt ; https://en.wikisource.org/wiki/Wearing_of_the_Green",
  ],
  [
    "men-of-harlech",
    "Men of Harlech",
    "G",
    112,
    `{section: Verse 1}
[G]Hark! I hear the [D]foe ad[G]vancing,
[G]Barbed steeds are [D]proudly [G]prancing,
[G]Helmets in the [C]sunbeams [G]glancing
[Am]Glitter [D7]through the [G]trees.
[G]Men of Harlech, [D]lie ye [G]dreaming?
[G]See ye not their [D]falchions [G]gleaming,
[G]While their pennons [C]gaily [G]streaming
[Am]Flutter [D7]in the [G]breeze?
[Em]From the rocks re[B7]bounding,
[Em]Let the war cry [B7]sounding
[Em]Summon all at [Am]Cambria's call,
The [D]haughty foe sur[D7]rounding,
[G]Men of Harlech, [D]on to [G]glory!
[G]See, your banner [D]famed in [G]story
[C]Waves these burning [G]words be[Em]fore ye
"[Am]Britain [D7]scorns to [G]yield!"

{section: Verse 2}
[G]'Mid the fray, see [D]dead and [G]dying,
[G]Friend and foe to[D]gether [G]lying;
[G]All around, the [C]arrows [G]flying,
[Am]Scatter [D7]sudden [G]death!
[G]Frighten'd steeds are [D]wildly [G]neighing,
[G]Brazen trumpets [D]hoarsely [G]braying,
[G]Wounded men for [C]mercy [G]praying
[Am]With their [D7]parting [G]breath!
[Em]See! they're in dis[B7]order!
[Em]Comrades, keep close [B7]order!
[Em]Ever they shall [Am]rue the day
They [D]ventured o'er the [D7]border!
[G]Now the Saxon [D]flies be[G]fore us!
[G]Vict'ry's banner [D]floateth [G]o'er us!
[C]Raise the loud ex[G]ulting [Em]chorus
"[Am]Britain [D7]wins the [G]field!"`,
    "English words: Thomas Oliphant (1799–1880), 1862; music: traditional Welsh air, first printed in Edward Jones, Musical and Poetical Relicks of the Welsh Bards (1794). Both verses of Oliphant's text. Source: https://en.wikisource.org/wiki/Men_of_Harlech_(Oliphant,_1862)",
  ],
  [
    "all-through-night",
    "All Through the Night",
    "G",
    72,
    `{section: Verse 1}
[G]Sleep, my child, and [D7]peace at[G]tend thee,
[C]All through the [D7]night; [G]
[G]Guardian angels [D7]God will [G]send thee,
[C]All through the [D7]night; [G]
[C]Soft the drowsy [G]hours are creeping,
[C]Hill and vale in [D]slumber sleeping,
[G]I my loving [D7]vigil [G]keeping,
[C]All through the [D7]night. [G]

{section: Verse 2}
[G]While the moon her [D7]watch is [G]keeping,
[C]All through the [D7]night; [G]
[G]While the weary [D7]world is [G]sleeping,
[C]All through the [D7]night; [G]
[C]O'er thy spirit [G]gently stealing,
[C]Visions of de[D]light revealing,
[G]Breathes a pure and [D7]holy [G]feeling,
[C]All through the [D7]night. [G]

{section: Verse 3}
[G]Hark, a solemn [D7]bell is [G]ringing,
[C]Clear through the [D7]night; [G]
[G]You, my love, are [D7]heav'nward [G]winging,
[C]Home through the [D7]night. [G]
[C]Earthly dust from [G]off thee shaken,
[C]By good angels [D]art thou taken;
[G]Soul immortal [D7]shalt thou [G]waken,
[C]Home through the [D7]night. [G]`,
    "English words: Sir Harold Boulton (1859–1935), 1884; music: traditional Welsh air Ar Hyd y Nos, first printed in Edward Jones, Musical and Poetical Relicks of the Welsh Bards (1784). All three verses, as printed in Famous Songs, ed. H. E. Krehbiel. Source: https://en.wikisource.org/wiki/Famous_Songs/All_through_the_Night ; https://en.wikisource.org/wiki/Ar_Hyd_y_Nos",
  ],
  [
    "lord-randal",
    "Lord Randal",
    "Am",
    84,
    `{section: Verse 1}
"O [Am]where ha you been, Lord [C]Randal, my [G]son?
And [Am]where ha you been, my [C]handsome young [E7]man?"
"I ha [Am]been at the greenwood; [C]mother, mak my bed [G]soon,
For I'm [Am]wearied wi hunting, and [E7]fain wad lie [Am]down."

{section: Verse 2}
"And [Am]what did she give you, Lord [C]Randal, my [G]son?
And [Am]what did she give you, my [C]handsome young [E7]man?"
"Eels [Am]fried in a pan; [C]mother, mak my bed [G]soon,
For I'm [Am]wearied wi huntin, and [E7]fain wad lie [Am]down."

{section: Verse 3}
"O I [Am]fear you are poisoned, Lord [C]Randal, my [G]son!
I [Am]fear you are poisoned, my [C]handsome young [E7]man!"
"O [Am]yes, I am poisoned; [C]mother, mak my bed [G]soon,
For I'm [Am]sick at the heart, and I [E7]fain wad lie [Am]down."

{section: Verse 4}
"What d'ye [Am]leave to your true-love, Lord [C]Randal, my [G]son?
What d'ye [Am]leave to your true-love, my [C]handsome young [E7]man?"
"I [Am]leave her hell and fire; [C]mother, mak my bed [G]soon,
For I'm [Am]sick at the heart, and I [E7]fain wad lie [Am]down."`,
    "Words: traditional Scottish ballad, Child 12A, in Francis James Child, The English and Scottish Popular Ballads, vol. 1 (1882); music: traditional air. Stanzas 1, 3, 6 and 10 of version A. Source: https://en.wikisource.org/wiki/The_English_and_Scottish_Popular_Ballads/Part_1/Chapter_12",
  ],
  [
    "bendemeer",
    "Bendemeer's Stream",
    "G",
    96,
    `{section: Verse 1}
There's a [G]bower of roses by [C]Bendemeer's [G]stream,
And the nightingale sings round it [D]all the day long;
In the [G]time of my childhood 'twas [C]like a sweet [G]dream,
To [C]sit in the roses and [D]hear the bird's [G]song.
That [G]bower and its music I [C]never for[G]get,
But oft when alone, in the [Em]bloom of the [D]year,
I [G]think—is the nightingale [C]singing there [G]yet?
Are the [C]roses still bright by the [D]calm Bende[G]meer?

{section: Verse 2}
No, the [G]roses soon wither'd that [C]hung o'er the [G]wave,
But some blossoms were gather'd, while [D]freshly they shone,
And a [G]dew was distill'd from their [C]flowers, that [G]gave
All the [C]fragrance of summer, when [D]summer was [G]gone.
Thus [G]memory draws from de[C]light, ere it [G]dies,
An essence that breathes of it [Em]many a [D]year;
Thus [G]bright to my soul, as 'twas [C]then to my [G]eyes,
Is that [C]bower on the banks of the [D]calm Bende[G]meer!`,
    "Words: Thomas Moore (1779–1852), from Lalla Rookh (The Veiled Prophet of Khorassan), 1817; music: traditional Irish air. Both stanzas. Source: https://en.wikisource.org/wiki/Lalla_Rookh/The_Veiled_Prophet_of_Khorassan",
  ],
  [
    "lass-richmond-hill",
    "The Lass of Richmond Hill",
    "G",
    100,
    `{section: Verse 1}
On [G]Richmond Hill there [D]lives a [G]lass,
More [C]bright than [G]May-day [D]morn,
Whose [G]charms all other [D]maids sur[G]pass,
A [C]rose with[G]out a [D7]thorn. [G]

{section: Chorus}
This [G]lass so neat, with [C]smiles so sweet,
Has [G]won my right good-[D]will;
I'd [G]crowns resign to [C]call thee mine,
Sweet [G]Lass of [D7]Richmond [G]Hill.

{section: Verse 2}
Ye [G]zephyrs gay that [D]fan the [G]air,
And [C]wanton [G]thro' the [D]grove,
Oh! [G]whisper to my [D]charming [G]fair;
I [C]die for [G]her in [D7]love. [G]
How [G]happy will the [D]shepherd [G]be,
Who [C]calls this [G]nymph his [D]own!
Oh! [G]may her choice be [D]fix'd on [G]me,
Mine's [C]fix'd on [G]her a[D7]lone. [G]

{section: Chorus}
This [G]lass so neat, with [C]smiles so sweet,
Has [G]won my right good-[D]will;
I'd [G]crowns resign to [C]call thee mine,
Sweet [G]Lass of [D7]Richmond [G]Hill.`,
    "Words: Leonard McNally (1752–1820), 1789; music: James Hook (1746–1827), 1789. Both stanzas as printed in the chapbook The Linnet (Falkirk, 1819); the refrain, printed once there, is repeated as a chorus. Source: https://en.wikisource.org/wiki/The_Linnet_(1819,_Falkirk)/The_Lass_of_Richmond_Hill",
  ],
  [
    "sally-gardens",
    "Down by the Salley Gardens",
    "D",
    72,
    `{section: Verse 1}
[D]Down by the salley [G]gardens my [D]love and I did [A]meet;
She [D]passed the salley [G]gardens with [D]little [A]snow-white [D]feet.
She [Bm]bid me take love [G]easy, as the [D]leaves grow on the [A]tree;
But [D]I, being young and [G]foolish, with [D]her did [A]not a[D]gree.

{section: Verse 2}
In a [D]field by the river my [G]love and [D]I did [A]stand,
And [D]on my leaning [G]shoulder she [D]laid her [A]snow-white [D]hand.
She [Bm]bid me take life [G]easy, as the [D]grass grows on the [A]weirs;
But [D]I was young and [G]foolish, and [D]now am [A]full of [D]tears.`,
    "Words: William Butler Yeats (1865–1939), The Wanderings of Oisin and Other Poems, 1889; music: traditional Irish air. Both stanzas. Source: https://en.wikisource.org/wiki/The_Wanderings_of_Oisin_and_Other_Poems/Down_by_the_Salley_Gardens",
  ],
  [
    "streets-laredo",
    "The Streets of Laredo (The Cowboy's Lament)",
    "G",
    100,
    `{section: Verse 1}
[G]As I walked out in the [D]streets of La[G]redo,
[G]As I walked out in La[D]redo one [G]day,
I [G]spied a poor cowboy [D]wrapped up in white [G]linen,
Wrapped [C]up in white [G]linen as [D]cold as the [G]clay.

{section: Chorus}
"Oh, [G]beat the drum slowly and [D]play the fife [G]lowly,
[G]Play the Dead March as you [D]carry me a[G]long;
Take me [G]to the green valley, there [D]lay the sod [G]o'er me,
For [C]I'm a young [G]cowboy and I [D]know I've done [G]wrong.

{section: Verse 2}
"I [G]see by your outfit that [D]you are a [G]cowboy,"
These [G]words he did say as I [D]boldly stepped [G]by.
"Come [G]sit down beside me and [D]hear my sad [G]story;
I was [C]shot in the [G]breast and I [D]know I must [G]die.

{section: Chorus}
"Let [G]sixteen gamblers come [D]handle my [G]coffin,
Let [G]sixteen cowboys come [D]sing me a [G]song,
Take me [G]to the graveyard and [D]lay the sod [G]o'er me,
For [C]I'm a poor [G]cowboy and I [D]know I've done [G]wrong.

{section: Verse 3}
"Go [G]write a letter to my [D]gray-haired [G]mother,
And [G]carry the same to my [D]sister so [G]dear;
But [G]not a word of this [D]shall you [G]mention
When a [C]crowd gathers [G]round you my [D]story to [G]hear.

{section: Chorus}
"Then [G]beat your drum lowly and [D]play your fife [G]slowly,
[G]Beat the Dead March as you [D]carry me a[G]long;
We [G]all love our cowboys so [D]young and so [G]handsome,
We [C]all love our [G]cowboys al[D]though they've done [G]wrong.`,
    'Words: traditional American cowboy ballad, as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910 (as "The Cowboy\'s Lament"). Stanzas 1, 2 and 4 with three of the printed choruses. Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt',
  ],
  [
    "git-along-dogies",
    "Whoopee Ti Yi Yo, Git Along Little Dogies",
    "D",
    110,
    `{section: Verse 1}
As [D]I walked out one morning for [G]pleasure,
I [D]spied a cow-puncher all [A]riding a[D]lone;
His [D]hat was throwed back and his [G]spurs was a jingling,
As [D]he approached me a-[A]singin' this [D]song,

{section: Chorus}
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
It's your mis[D]fortune, and none of my [A]own.
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
For you know Wy[A]oming will be your new [D]home.

{section: Verse 2}
[D]Early in the spring we round [G]up the dogies,
[D]Mark and brand and bob [A]off their [D]tails;
[D]Round up our horses, load [G]up the chuck-wagon,
[D]Then throw the dogies up[A]on the [D]trail.

{section: Chorus}
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
It's your mis[D]fortune, and none of my [A]own.
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
For you know Wy[A]oming will be your new [D]home.

{section: Verse 3}
[D]Some boys goes up the trail for [G]pleasure,
But [D]that's where you get it most [A]awfully [D]wrong;
For you [D]haven't any idea the [G]trouble they give us
While [D]we go driving them [A]all a[D]long.

{section: Verse 4}
Your [D]mother she was raised way [G]down in Texas,
Where the [D]jimson weed and [A]sand-burrs [D]grow;
Now we'll [D]fill you up on prickly [G]pear and cholla
Till [D]you are ready for the [A]trail to Ida[D]ho.

{section: Chorus}
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
It's your mis[D]fortune, and none of my [A]own.
[D]Whoopee ti yi yo, git a[G]long little [D]dogies,
For you know Wy[A]oming will be your new [D]home.`,
    "Words: traditional American cowboy song, as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1, 2, 4 and 6 with chorus. Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt",
  ],
  [
    "chisholm-trail",
    "The Old Chisholm Trail",
    "G",
    120,
    `{section: Verse 1}
[G]Come along, boys, and [D]listen to my [G]tale,
I'll [G]tell you of my troubles on the [D]old Chisholm [G]trail.

{section: Refrain}
[G]Coma ti yi youpy, youpy [C]ya, youpy [G]ya,
[G]Coma ti yi youpy, [D]youpy [G]ya.

{section: Verse 2}
I [G]started up the trail Oc[D]tober twenty-[G]third,
I [G]started up the trail with the [D]2-U [G]herd.
Oh, a [G]ten dollar hoss and a [D]forty dollar [G]saddle,
And I'm [G]goin' to punchin' [D]Texas [G]cattle.

{section: Refrain}
[G]Coma ti yi youpy, youpy [C]ya, youpy [G]ya,
[G]Coma ti yi youpy, [D]youpy [G]ya.

{section: Verse 3}
I [G]woke up one morning on the [D]old Chisholm [G]trail,
[G]Rope in my hand and a [D]cow by the [G]tail.
[G]Feet in the stirrups and [D]seat in the [G]saddle,
I [G]hung and rattled with them [D]long-horn [G]cattle.

{section: Refrain}
[G]Coma ti yi youpy, youpy [C]ya, youpy [G]ya,
[G]Coma ti yi youpy, [D]youpy [G]ya.

{section: Verse 4}
Oh it's [G]bacon and beans most [D]every [G]day,
I'd as [G]soon be a-eatin' [D]prairie [G]hay.
With my [G]knees in the saddle and my [D]seat in the [G]sky,
I'll quit [G]punching cows in the [D]sweet by and [G]by.

{section: Refrain}
[G]Coma ti yi youpy, youpy [C]ya, youpy [G]ya,
[G]Coma ti yi youpy, [D]youpy [G]ya.`,
    "Words: traditional American cowboy song, as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Lyric selection of eight couplets with refrain. Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt",
  ],
  [
    "bury-me-not",
    "Bury Me Not on the Lone Prairie (The Dying Cowboy)",
    "G",
    84,
    `{section: Verse 1}
"O [G]bury me not on the [C]lone prai[G]rie,"
These words came [D]low and mourn[G]fully
From the pallid [C]lips of a [G]youth who lay
On his [D]dying bed at the close of [G]day.

{section: Verse 2}
He had [G]wailed in pain till [C]o'er his [G]brow
Death's shadows [D]fast were gathering [G]now;
He thought of his [C]home and his [G]loved ones nigh
As the [D]cowboys gathered to see him [G]die.

{section: Chorus}
"O [G]bury me not on the [C]lone prai[G]rie
Where the wild coy[D]otes will howl o'er [G]me,
In a narrow [C]grave just [G]six by three,
O [D]bury me not on the lone prai[G]rie.

{section: Verse 3}
"It [G]matters not, I've [C]oft been [G]told,
Where the body [D]lies when the heart grows [G]cold;
Yet grant, Oh [C]grant this [G]wish to me,
O [D]bury me not on the lone prai[G]rie.

{section: Chorus}
"O then [G]bury me not on the [C]lone prai[G]rie,
In a narrow [D]grave six foot by [G]three,
Where the buffalo [C]paws o'er a [G]prairie sea,
O [D]bury me not on the lone prai[G]rie.

{section: Verse 4}
"O [G]bury me not," and his [C]voice failed [G]there,
But we took no [D]heed of his dying [G]prayer;
In a narrow [C]grave just [G]six by three
We [D]buried him there on the lone prai[G]rie.`,
    'Words: traditional American cowboy ballad, as printed (as "The Dying Cowboy") in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1, 2, 4 and 12 with two of the printed choruses; "cayotes" modernised to "coyotes". Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt',
  ],
  [
    "erie-canal",
    "Low Bridge, Everybody Down (The Erie Canal)",
    "Em",
    112,
    `{section: Verse 1}
[Em]I've got an old mule, and her [Am]name is [Em]Sal,
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
She's a [Em]good old worker and a [Am]good old [Em]pal,
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
We've [G]hauled some barges [D]in our [G]day,
Filled with [Em]lumber, [Am]coal and [B7]hay,
And [Em]every inch of the [Am]way I [Em]know,
From [Am]Albany [B7]to Buffa[Em]lo.

{section: Chorus}
[G]Low bridge, every[C]body [G]down,
[G]Low bridge, we must be [D]getting near a [G]town.
You can [G]always tell your [C]neighbor; you can [G]always tell your [Em]pal,
If he's [Am]ever navi[D]gated on the [G]Erie Canal.

{section: Verse 2}
We'd [Em]better look 'round for a [Am]job, old [Em]gal,
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
You [Em]bet your life I wouldn't [Am]part with [Em]Sal,
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
Gid[G]dyap there gal, we've [D]passed that [G]lock,
We'll make [Em]Rome 'fore [Am]six o'[B7]clock,
So [Em]one more trip and [Am]then we'll [Em]go,
Right [Am]straight back [B7]to Buffa[Em]lo.

{section: Chorus}
[G]Low bridge, every[C]body [G]down,
[G]Low bridge, I've got the [D]finest mule in [G]town.
Once a [G]man named Mike Mc[C]Ginty tried to [G]put it over [Em]Sal,
Now he's [Am]way down at the [D]bottom of the [G]Erie Canal.

{section: Verse 3}
Oh, [Em]where would I be if I [Am]lost my [Em]pal?
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
Oh, I'd [Em]like to see a mule as [Am]good as [Em]Sal,
[Em]Fifteen years on the [B7]Erie Ca[Em]nal.
A [G]friend of mine once [D]got her [G]sore,
Now, he's [Em]got a [Am]broken [B7]jaw,
'Cause she [Em]let fly with her [Am]iron [Em]toe
And [Am]kicked him [B7]into Buffa[Em]lo.

{section: Chorus}
[G]Low bridge, every[C]body [G]down,
[G]Low bridge, I've got the [D]finest mule in [G]town.
If you're [G]looking 'round for [C]trouble, better [G]stay away from [Em]Sal,
She's the [Am]only fighting [D]donkey on the [G]Erie Canal.`,
    'Words and music: Thomas S. Allen (1876–1919), published 1913 by F. B. Haviland (first recorded 1912). Verses 1–3 with their choruses, from the original "fifteen years" text. Source: https://en.wikipedia.org/wiki/Low_Bridge_(song)',
  ],
  [
    "pretty-saro",
    "Pretty Saro",
    "G",
    96,
    `{section: Verse 1}
I [G]came to this country in [C]eighteen forty-[G]nine,
I saw so many [Em]lovers, but [D]never saw [G]mine.
I [G]viewed all around me and [C]saw I was a[G]lone;
And me a poor [Em]soldier and [D]far from my [G]home.

{section: Verse 2}
It [G]is not the long journey I'm [C]dreading to [G]go,
Nor leaving the [Em]country for the [D]debts that I [G]owe;
There's [G]nothing that grieves me nor [C]troubles my [G]mind
Like leaving pretty [Em]Sarah, my [D]darling, be[G]hind.

{section: Verse 3}
I [G]wish I was a poet that could [C]write a fine [G]hand,
I'd write my love a [Em]letter that [D]she might under[G]stand.
I'd [G]send it by the waters, where the [C]island over[G]flows,
And think on pretty [Em]Sarah wher[D]ever I [G]go.

{section: Verse 4}
And I [G]wish I was a little dove, had [C]wings and could [G]fly;
Right to my love's [Em]dwelling this [D]night I would [G]fly.
And [G]in her lily-white arms all [C]night I would [G]lie,
And out some little [Em]window next [D]morning I would [G]fly.`,
    "Words: traditional Appalachian song, sung by Miss Mackinney, Habersham Co., Ga., 1910; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (version B). Verses 1–4 of 5. Source: https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "black-is-color",
    "Black Is the Colour",
    "Am",
    80,
    `{section: Verse 1}
[Am]But black is the colour of [G]my true love's [Am]hair,
His [C]face is like some [G]rosy [Am]fair;
The [Am]prettiest face and the [C]neatest [G]hands,
I [Am]love the ground [E7]whereon he [Am]stands.

{section: Verse 2}
I [Am]love my love and [G]well he [Am]knows
I [C]love the ground where[G]on he [Am]goes.
If [Am]you no more on [C]earth I [G]see,
I [Am]can't serve you as [E7]you have [Am]me.

{section: Verse 3}
The [Am]winter's passed and the [G]leaves are [Am]green,
The [C]time is passed that [G]we have [Am]seen.
But [Am]still I hope the [C]time will [G]come
When [Am]you and I shall [E7]be as [Am]one.

{section: Verse 4}
So [Am]fare you well, my [G]own true [Am]love,
The [C]time has passed, but I [G]wish you [Am]well;
But [Am]still I hope the [C]time will [G]come
When [Am]you and I will [E7]be as [Am]one.`,
    "Words: traditional, sung by Mrs. Lizzie Roberts, Hot Springs, N.C., 1916; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (No. 85). Verses 1, 2, 3 and 5 of 6. Source: https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "sweet-betsy",
    "Sweet Betsy from Pike",
    "D",
    110,
    `{section: Verse 1}
Oh, [D]don't you remember sweet Betsy from [A]Pike,
Who [D]crossed the big mountains with [G]her lover [A]Ike,
And [D]two yoke of cattle, a [G]large yellow [D]dog,
A [D]tall shanghai rooster, and [A]one spotted [D]hog?

{section: Chorus}
Saying, [D]good-bye, Pike [A]County,
Farewell for a [D]while;
We'll come back a[G]gain
When we've [A]panned out our [D]pile.

{section: Verse 2}
One [D]evening quite early they camped on the [A]Platte,
'Twas [D]near by the road on a [G]green shady [A]flat;
Where [D]Betsy, quite tired, lay [G]down to re[D]pose,
While with [D]wonder Ike gazed on his [A]Pike County [D]rose.

{section: Verse 3}
They [D]soon reached the desert, where Betsy gave [A]out,
And [D]down in the sand she lay [G]rolling a[A]bout;
While [D]Ike in great terror looked [G]on in sur[D]prise,
Saying "[D]Betsy, get up, you'll get [A]sand in your [D]eyes."

{section: Chorus}
Saying, [D]good-bye, Pike [A]County,
Farewell for a [D]while;
I'd go back to-[G]night
If it [A]was but a [D]mile.

{section: Verse 4}
One [D]morning they climbed up a very high [A]hill,
And with [D]wonder looked down into [G]old Placer[A]ville;
Ike [D]shouted and said, as he [G]cast his eyes [D]down,
"Sweet [D]Betsy, my darling, we've [A]got to Hang[D]town."`,
    'Words: California gold-rush song, attributed to John A. Stone ("Old Put", died 1863), Put\'s Golden Songster, 1858; text as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1, 2, 3 and 7 with the printed choruses. Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt',
  ],
  [
    "wild-colonial-boy",
    "The Wild Colonial Boy",
    "G",
    112,
    `{section: Verse 1}
'Tis [G]of a wild Colonial boy, Jack [C]Doolan was his [G]name,
Of poor but honest [Em]parents he was [A7]born in Castle[D]maine.
He [G]was his father's only hope, his [C]mother's only [G]joy,
And dearly did his [C]parents love the [D]wild Colonial [G]boy.

{section: Chorus}
Come, [G]all my hearties, we'll [C]roam the mountains [G]high,
Together we will plunder, to[A7]gether we will [D]die.
We'll [G]wander over valleys, and [C]gallop over [G]plains,
And we'll scorn to live in [C]slavery, bound [D]down with iron [G]chains.

{section: Verse 2}
He was [G]scarcely sixteen years of age when he [C]left his father's [G]home,
And through Australia's [Em]sunny clime a [A7]bushranger did [D]roam.
He [G]robbed those wealthy squatters, their [C]stock he did de[G]stroy,
And a terror to Aus[C]tralia was the [D]wild Colonial [G]boy.

{section: Verse 3}
In [G]sixty-one this daring youth com[C]menced his wild ca[G]reer,
With a heart that knew no [Em]danger, no [A7]foeman did he [D]fear.
He [G]stuck up the Beechworth mail coach, and [C]robbed Judge MacE[G]voy,
Who trembled, and gave up his [C]gold to the [D]wild Colonial [G]boy.

{section: Chorus}
Come, [G]all my hearties, we'll [C]roam the mountains [G]high,
Together we will plunder, to[A7]gether we will [D]die.
We'll [G]wander over valleys, and [C]gallop over [G]plains,
And we'll scorn to live in [C]slavery, bound [D]down with iron [G]chains.

{section: Verse 4}
"Sur[G]render now, Jack Doolan, you [C]see there's three to [G]one.
Surrender now, Jack [Em]Doolan, you [A7]daring highway[D]man."
He [G]drew a pistol from his belt, and [C]shook the little [G]toy.
"I'll fight, but not sur[C]render," said the [D]wild Colonial [G]boy.`,
    'Words: traditional Australian bushranger ballad, as printed in A. B. "Banjo" Paterson (1864–1941), ed., The Old Bush Songs, 1905. Verses 1, 2, 3 and 6 with chorus. Source: https://aleph.pglaf.org/1/0/4/9/10493/10493-0.txt',
  ],
  [
    "botany-bay",
    "Botany Bay",
    "G",
    104,
    `{section: Verse 1}
[G]Farewell to old [C]England for[G]ever,
Fare[G]well to my rum culls as [D]well,
Fare[G]well to the well known Old [C]Bai[G]lee,
Where I [G]used for to [D]cut such a [G]swell.

{section: Refrain}
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing too-ral, li-oor-al, li-[D]ay,
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing [G]too-ral, li-[D]oor-al, li-[G]ay.

{section: Verse 2}
There's the [G]captain as is our com[C]man[G]dier,
There's the [G]bo'sun and all the ship's [D]crew,
There's the [G]first and the second class [C]pas-sen[G]gers
Knows what [G]we poor con[D]victs go [G]through.

{section: Refrain}
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing too-ral, li-oor-al, li-[D]ay,
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing [G]too-ral, li-[D]oor-al, li-[G]ay.

{section: Verse 3}
'Taint [G]leaving Old England we [C]cares a[G]bout,
'Taint cos we [G]mis-spells wot we [D]knows,
But be[G]cos all we light finger'd [C]gen[G]try
Hops a[G]round with a [D]log on our [G]toes.

{section: Verse 4}
Oh, [G]had I the wings of a [C]turtle-[G]dove!
I'd [G]soar on my pinions so [D]high;
Slap [G]bang to the arms of my [C]Polly [G]love,
And in [G]her sweet pres[D]ence I'd [G]die.

{section: Refrain}
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing too-ral, li-oor-al, li-[D]ay,
Singing [G]too-ral, li-oor-al, li-[C]ad-di[G]ty,
Singing [G]too-ral, li-[D]oor-al, li-[G]ay.`,
    "Words: Henry Pottinger Stephens (1851–1903) and William Yardley (1849–1900), from the burlesque Little Jack Sheppard (Gaiety Theatre, London, 1885), published in Selection of Words and Music from Little Jack Sheppard, 1886; music arranged by Meyer Lutz (1829–1903) and others. Verses 1–4 of 5 with refrain. Source: https://www.australianculture.org/botany-bay-1885/",
  ],
  [
    "click-go-shears",
    "Click Go the Shears (The Bare Belled Ewe)",
    "G",
    120,
    `{section: Verse 1}
Oh, [G]down at the catching pen an [C]old shearer [G]stands,
[G]Grasping his shears in his [A7]long bony [D]hands;
[G]Fixed is his gaze on a [C]bare belled [G]ewe,
Saying "If I can only [D]get her, won't I make the ringer [G]go."

{section: Chorus}
[G]Click goes his shears; click, [C]click, [G]click.
Wide are the blows, and his [A7]hand is moving [D]quick,
The [G]ringer looks round, for he [C]lost it by a [G]blow,
And he curses that old [D]shearer with the bare belled [G]ewe.

{section: Verse 2}
At the [G]end of the board, in a [C]cane-bottomed [G]chair,
The [G]boss remains seated with his [A7]eyes every[D]where;
He [G]marks well each fleece as it [C]comes to the [G]screen,
And he watches where it comes from if [D]not taken off [G]clean.

{section: Verse 3}
The [G]shearers now are scattered [C]many miles and [G]far;
Some in [G]other sheds perhaps, [A7]singing out for "[D]tar."
[G]Down at the bar, there the [C]old shearer [G]stands,
[G]Grasping his glass in his [D]long bony [G]hands.`,
    'Words: anonymous, signed "C. C.", Eynesbury, 20 Nov. 1891; first printed as "The Bare Belled Ewe" in The Bacchus Marsh Express, 5 December 1891 (tune: Ring the Bell, Watchman). Lyric selection: opening stanza, the boss stanza, and the closing lines of the shearing\'s-over stanza. Source: https://australianculture.org/the-bare-belled-ewe-1891/',
  ],
  [
    "deep-river",
    "Deep River",
    "D",
    60,
    `{section: Refrain}
Deep [D]river, my [Bm]home is over [G]Jor[D]dan,
Deep [D]river, Lord, I want to cross [Em]over [A7]in to camp [D]ground.
Deep [D]river, my [Bm]home is over [G]Jor[D]dan,
Deep [D]river, Lord, I want to cross [A7]over in to camp [D]ground.

{section: Verse}
Oh [G]don't you want to go to that [D]gospel feast,
That [G]promis'd land where [D]all is [A]peace?
Oh deep [D]river, Lord, I want to cross [A7]over in to camp [D]ground.`,
    "Words: traditional African-American spiritual; arranged by Harry Thacker Burleigh (1866–1949), published by G. Ricordi & Co., New York, 1917. Complete text as printed in the 1917 edition. Source: https://digitalcommons.conncoll.edu/sheetmusic/261/",
  ],
  [
    "the-cuckoo",
    "The Cuckoo",
    "Am",
    84,
    `{section: Verse 1}
The [Am]cuckoo is a [C]merry bird, she [G]sings as she [Am]flies,
She [Am]brings us good [C]tidings and [G]tells us no [Am]lies;
She [C]sucks the sweet [G]flowers to make her sing [Am]clear,
And she [Am]never sings "cuckoo" till [E7]summer is [Am]near.

{section: Verse 2}
O [Am]meeting is a [C]pleasure, but [G]parting a [Am]grief,
An in[Am]constant lover is [C]worse than a [G]thief[Am];
For a [C]thief will but rob you and [G]take all you [Am]have,
But an in[Am]constant lover will [E7]bring you to the [Am]grave.

{section: Verse 3}
Come [Am]all you young [C]women wher[G]ever you [Am]be,
Build [Am]never your [C]nest in the [G]top of a [Am]tree;
For the [C]leaves they will [G]wither, the branches de[Am]cay,
And the [Am]beauty of fair maids will [E7]soon fade a[Am]way.`,
    "Words: traditional English, as printed in George Butterworth (1885–1916), Folk Songs from Sussex, 1913 (No. 6). Verses 1, 2 and 4 of 4. Source: https://www.lieder.net/lieder/get_text.html?TextId=16692",
  ],
  [
    "sur-le-pont",
    "Sur le pont d'Avignon",
    "G",
    120,
    `{section: Refrain}
[G]Sur le pont [D]d'Avignon,
[G]L'on y passe, [D]l'on y danse,
[G]Sur le pont [D]d'Avignon,
[G]L'on y danse [D7]tout en [G]rond.

{section: Couplet 1}
[G]Les messieurs [C]font comm' [G]ça,
[G]Les dames [C]font comm' [G]ça.

{section: Refrain}
[G]Sur le pont [D]d'Avignon,
[G]L'on y passe, [D]l'on y danse,
[G]Sur le pont [D]d'Avignon,
[G]L'on y danse [D7]tout en [G]rond.

{section: Couplet 2}
[G]Les abbés [C]font comm' [G]ça,
[G]Les soldats [C]font comm' [G]ça.

{section: Refrain}
[G]Sur le pont [D]d'Avignon,
[G]L'on y passe, [D]l'on y danse,
[G]Sur le pont [D]d'Avignon,
[G]L'on y danse [D7]tout en [G]rond.

{section: Couplet 3}
[G]Les buveurs [C]font comm' [G]ça,
[G]Les gamins [C]font comm' [G]ça.

{section: Refrain}
[G]Sur le pont [D]d'Avignon,
[G]L'on y passe, [D]l'on y danse,
[G]Sur le pont [D]d'Avignon,
[G]L'on y danse [D7]tout en [G]rond.`,
    "Words and music: traditional French (anonymous), as printed in Jean-Baptiste Weckerlin (1821–1910), Chansons et rondes enfantines, Garnier, Paris, 1870. Refrain and first couplet from Weckerlin; couplets 2 and 3 built from the variant lines he lists. Source: https://fr.wikisource.org/wiki/Sur_le_pont_d%E2%80%99Avignon_(Weckerlin_1870)",
  ],
  [
    "alouette",
    "Alouette",
    "G",
    110,
    `{section: Refrain}
[G]Alouette, gentille a[D]louette,
[G]Alouette, [D]je te plume[G]rai.

{section: Verse 1}
[G]Je te plumerai la [D]tête,
[G]Je te plumerai la [D]tête,
Et la tête, et la tête,
[D7]Oh!

{section: Refrain}
[G]Alouette, gentille a[D]louette,
[G]Alouette, [D]je te plume[G]rai.

{section: Verse 2}
[G]Je te plumerai le [D]bec,
[G]Je te plumerai le [D]bec,
Et le bec, et le bec,
Et la tête, et la tête,
[D7]Oh!

{section: Refrain}
[G]Alouette, gentille a[D]louette,
[G]Alouette, [D]je te plume[G]rai.

{section: Verse 3}
[G]Je te plumerai les [D]pattes,
[G]Je te plumerai les [D]pattes,
Et les pattes, et les pattes,
Et le bec, et le bec,
Et la tête, et la tête,
[D7]Oh!

{section: Refrain}
[G]Alouette, gentille a[D]louette,
[G]Alouette, [D]je te plume[G]rai.`,
    "Words and music: traditional French-Canadian (anonymous); first printed in A Pocket Song Book for the Use of Students and Graduates of McGill College, Montreal, 1879. Text as in R. P. Jameson and A. E. Heacox, Chants de France, D. C. Heath, 1922. Refrain and verses 1–3. Source: https://fr.wikisource.org/wiki/Alouette ; https://en.wikipedia.org/wiki/Alouette_(song)",
  ],
  [
    "claire-fontaine",
    "À la claire fontaine",
    "G",
    80,
    `{section: Verse 1}
[G]À la claire fon[D]taine
M'en allant prome[G]ner,
J'ai trouvé l'eau si [C]belle
Que je [D]m'y suis bai[G]gné.

{section: Refrain}
Lui ya longtemps que je [D]t'aime,
Jamais je ne t'ou[D7]blie[G]rai.

{section: Verse 2}
[G]Sous les feuilles d'un [D]chêne
Je me suis fait sé[G]cher;
Sur la plus haute [C]branche
Le ros[D]signol chan[G]tait.

{section: Refrain}
Lui ya longtemps que je [D]t'aime,
Jamais je ne t'ou[D7]blie[G]rai.

{section: Verse 3}
[G]Chante, rossignol, [D]chante,
Toi qui as le cœur [G]gai;
Tu as le cœur à [C]rire,
Moi je [D]l'ai à pleu[G]rer.

{section: Refrain}
Lui ya longtemps que je [D]t'aime,
Jamais je ne t'ou[D7]blie[G]rai.

{section: Verse 4}
[G]Je voudrais que la [D]rose
Fût encore au ro[G]sier,
Et moi et ma maî[C]tresse
Dans les [D]mêm's ami[G]tiés.

{section: Refrain}
Lui ya longtemps que je [D]t'aime,
Jamais je ne t'ou[D7]blie[G]rai.`,
    'Words and music: traditional French (anonymous), sung in France and French Canada since the 18th century; printed in James Huston, Répertoire national, Montreal, 1848. Text as in R. P. Jameson and A. E. Heacox, Chants de France, D. C. Heath, 1922 ("Lui ya" = il y a). Verses 1, 2, 3 and 5 with refrain. Source: https://fr.wikisource.org/wiki/%C3%80_la_claire_fontaine',
  ],
  [
    "il-etait-une-bergere",
    "Il était une bergère",
    "G",
    110,
    `{section: Verse 1}
[G]Il était une ber[D]gère,
Et ron, ron, ron, petit pata[G]pon;
Il était une ber[D]gère,
Qui gardait ses mou[G]tons,
Ron, [D]ron,
Qui gardait ses mou[G]tons.

{section: Verse 2}
[G]Elle fit un fro[D]mage,
Et ron, ron, ron, petit pata[G]pon;
Elle fit un fro[D]mage
Du lait de ses mou[G]tons,
Ron, [D]ron,
Du lait de ses mou[G]tons.

{section: Verse 3}
[G]Le chat qui la re[D]garde,
Et ron, ron, ron, petit pata[G]pon;
Le chat qui la re[D]garde
D'un petit air fri[G]pon,
Ron, [D]ron,
D'un petit air fri[G]pon.

{section: Verse 4}
[G]Si tu y mets la [D]patte,
Et ron, ron, ron, petit pata[G]pon;
Si tu y mets la [D]patte,
Tu auras du bâ[G]ton,
Ron, [D]ron,
Tu auras du bâ[G]ton.`,
    "Words and music: traditional French ronde (anonymous, 17th century); printed in Henri Plon, Chants et chansons populaires de la France, 1858, and Jean-Baptiste Weckerlin (1821–1910), Chansons et rondes enfantines, Garnier, Paris, 1870. Verses 1–4 of the original. Source: https://fr.wikisource.org/wiki/Chansons_et_rondes_enfantines/Il_%C3%A9tait_une_berg%C3%A8re ; https://fr.wikipedia.org/wiki/Il_%C3%A9tait_une_berg%C3%A8re",
  ],
  [
    "cadet-rousselle",
    "Cadet Rousselle",
    "G",
    100,
    `{section: Verse 1}
[G]Cadet Rousselle a trois ha[D]bits,
[G]Cadet Rousselle a trois ha[D]bits,
[G]Deux jaunes, l'autre en papier [D]gris;
[G]Deux jaunes, l'autre en papier [D]gris;
Il [D]met celui-là quand il [G]gèle,
Ou [D]quand il pleut, ou quand il [G]grêle:

{section: Refrain}
[G]Ah! ah! ah! [D]mais vraiment,
[G]Cadet Rousselle est [D7]bon en[G]fant!

{section: Verse 2}
[G]Cadet Rousselle a trois beaux [D]yeux,
[G]Cadet Rousselle a trois beaux [D]yeux,
[G]L'un r'garde à Caen, l'autre à Ba[D]yeux;
[G]L'un r'garde à Caen, l'autre à Ba[D]yeux;
Comme [D]il n'a pas la vu' bien [G]nette,
Le [D]troisième c'est sa lor[G]gnette:

{section: Refrain}
[G]Ah! ah! ah! [D]mais vraiment,
[G]Cadet Rousselle est [D7]bon en[G]fant!

{section: Verse 3}
[G]Cadet Rousselle a trois gar[D]çons,
[G]Cadet Rousselle a trois gar[D]çons,
[G]L'un est voleur, l'autre est fri[D]pon;
[G]L'un est voleur, l'autre est fri[D]pon;
Le [D]troisième est un peu fi[G]celle,
Il [D]ressemble à Cadet Rous[G]selle:

{section: Refrain}
[G]Ah! ah! ah! [D]mais vraiment,
[G]Cadet Rousselle est [D7]bon en[G]fant!

{section: Verse 4}
[G]Cadet Rousselle a trois gros [D]chiens,
[G]Cadet Rousselle a trois gros [D]chiens,
[G]L'un court au lièvr', l'autre au la[D]pin;
[G]L'un court au lièvr', l'autre au la[D]pin;
L' [D]troisièm' s'enfuit quand on l'ap[G]pelle,
Comm' [D]le chien de Jean de Ni[G]velle:

{section: Refrain}
[G]Ah! ah! ah! [D]mais vraiment,
[G]Cadet Rousselle est [D7]bon en[G]fant!`,
    "Words: attributed to Gaspard de Chenu (b. 1717), Auxerre, 1792, on the old air of Jean de Nivelle; text as printed in Jean-Baptiste Weckerlin (1821–1910), Chansons et rondes enfantines, Garnier, Paris, 1870. Four of Weckerlin's couplets with refrain. Source: https://fr.wikisource.org/wiki/Chansons_et_rondes_enfantines/Cadet_Rousselle ; https://fr.wikipedia.org/wiki/Cadet_Rousselle_(chanson)",
  ],
  [
    "muss-i-denn",
    "Muss i denn",
    "G",
    100,
    `{section: Verse 1}
[G]Muss i denn, muss i denn
zum [D]Städtele hinaus, Städtele hinaus,
Und du, mein Schatz, bleibst [G]hier?
Wenn i komm', wenn i komm',
wenn i [C]wiedrum komm', wiedrum komm',
[G]Kehr' i ein, mein [D7]Schatz, bei [G]dir.
Kann i glei net [D]allweil bei dir sein,
Han i doch mei Freud' an [G]dir!
Wenn i komm', wenn i komm',
wenn i [C]wiedrum komm', wiedrum komm',
[G]Kehr' i ein, mein [D7]Schatz, bei [G]dir.

{section: Verse 2}
[G]Wie du weinst, wie du weinst,
Dass i [D]wandere muss, wandere muss,
Wie wenn d' Lieb' jetzt wär' vor[G]bei!
Sind au drauß, sind au drauß
Der [C]Mädele viel, Mädele viel,
[G]Lieber Schatz, i [D7]bleib dir [G]treu.
Denk du net, wenn i [D]'ne Andre seh',
No sei mein' Lieb' vor[G]bei;
Sind au drauß, sind au drauß
Der [C]Mädele viel, Mädele viel,
[G]Lieber Schatz, i [D7]bleib dir [G]treu.

{section: Verse 3}
[G]Über's Jahr, über's Jahr,
Wenn me [D]Träubele schneid't, Träubele schneid't,
Stell' i hier mi wiedrum [G]ein;
Bin i dann, bin i dann
Dein [C]Schätzele noch, Schätzele noch,
[G]So soll die [D7]Hochzeit [G]sein.
Über's Jahr, do ist [D]mein' Zeit vorbei,
Da g'hör' i mein und [G]dein;
Bin i dann, bin i dann
Dein [C]Schätzele noch, Schätzele noch,
[G]So soll die [D7]Hochzeit [G]sein.`,
    "Words: first stanza anonymous (Swabian); stanzas 2 and 3 by Christian Ludwig Heinrich Wagner (1783–1863), 1824; first published in Friedrich Silcher's (1789–1860) Volkslieder, Heft 2, op. 8, 1827; music: traditional Württemberg melody arranged by Friedrich Silcher. Complete three-stanza text. Source: https://de.wikipedia.org/wiki/Muss_i_denn,_muss_i_denn_zum_St%C3%A4dtele_hinaus",
  ],
  [
    "gedanken-frei",
    "Die Gedanken sind frei",
    "G",
    110,
    `{section: Verse 1}
[G]Die Gedanken sind [D]frei,
wer kann sie er[G]raten,
sie fliehen vor[D]bei
wie nächtliche [G]Schatten.
Kein [C]Mensch kann sie [G]wissen,
kein [D]Jäger er[G]schießen,
es [C]bleibet da[G]bei:
die Ge[D7]danken sind [G]frei.

{section: Verse 2}
[G]Ich denke, was ich [D]will,
und was mich be[G]glücket,
doch alles in der [D]Still,
und wie es sich [G]schicket.
Mein [C]Wunsch und Be[G]gehren
kann [D]niemand ver[G]wehren,
es [C]bleibet da[G]bei:
die Ge[D7]danken sind [G]frei.

{section: Verse 3}
[G]Und sperrt man mich [D]ein
im finsteren [G]Kerker,
das alles sind [D]rein
vergebliche [G]Werke;
denn [C]meine Ge[G]danken
zer[D]reißen die [G]Schranken
und [C]Mauern ent[G]zwei:
die Ge[D7]danken sind [G]frei.`,
    "Words and music: German folk song (anonymous), from broadsides c. 1780–1800; printed in Hoffmann von Fallersleben and Ernst Richter, Schlesische Volkslieder, 1842. Text as in Hans Breuer, Der Zupfgeigenhansl, 1920. Verses 1, 2 and 4 of the original. Source: https://de.wikipedia.org/wiki/Die_Gedanken_sind_frei",
  ],
  [
    "alle-vogel",
    "Alle Vögel sind schon da",
    "G",
    110,
    `{section: Verse 1}
[G]Alle Vögel sind schon [D]da,
[D7]alle Vögel, [G]alle.
[G]Welch ein Singen, [D]Musiziern,
[G]Pfeifen, Zwitschern, [D]Tiriliern!
[G]Frühling will nun [D]einmarschiern,
[D7]kommt mit Sang und [G]Schalle.

{section: Verse 2}
[G]Wie sie alle lustig [D]sind,
[D7]flink und froh sich [G]regen!
[G]Amsel, Drossel, [D]Fink und Star
[G]und die ganze [D]Vogelschar
[G]wünschen dir ein [D]frohes Jahr,
[D7]lauter Heil und [G]Segen.

{section: Verse 3}
[G]Was sie uns verkünden [D]nun,
[D7]nehmen wir zu [G]Herzen:
[G]Wir auch wollen [D]lustig sein,
[G]lustig wie die [D]Vögelein,
[G]hier und dort, feld[D]aus, feldein,
[D7]singen, springen, [G]scherzen.`,
    "Words: August Heinrich Hoffmann von Fallersleben (1798–1874), written 1835, published 1837; music: anonymous 18th-century melody, first set to these words in the Liederbuch des Rauhen Hauses, Hamburg, 1844. Complete three-stanza text. Source: https://de.wikipedia.org/wiki/Alle_V%C3%B6gel_sind_schon_da",
  ],
  [
    "lavenders-blue",
    "Lavender's Blue",
    "G",
    100,
    `{section: Verse 1}
[G]Lavender's blue, diddle, diddle!
[C]Lavender's [G]green;
[G]When I am king, diddle, diddle!
You [D]shall be [G]queen.

{section: Verse 2}
[G]Call up your men, diddle, diddle!
[C]Set them to [G]work;
[G]Some to the plough, diddle, diddle!
Some [D]to the [G]cart.

{section: Verse 3}
[G]Some to make hay, diddle, diddle!
[C]Some to cut [G]corn;
[G]While you and I, diddle, diddle!
Keep [D]ourselves [G]warm.`,
    "Words and music: traditional English (anonymous; a 17th-century broadside names the tune Lavender Green). Text as in The Baby's Opera, illustrated by Walter Crane (1845–1915), engraved by Edmund Evans, 1877 (1900 edition). Complete three-verse text of that edition. Source: https://en.wikisource.org/wiki/The_Baby%27s_Opera_(1900)/Lavender%27s_Blue ; https://en.wikipedia.org/wiki/Lavender%27s_Blue",
  ],
  [
    "oranges-lemons",
    "Oranges and Lemons",
    "G",
    120,
    `{section: Verse}
[G]Oranges and lemons, says the [D]bells of St. [G]Clement's;
[G]You owe me five farthings, says the [D]bells of St. [G]Martin's;
[D]When will you pay me, says the bells of Old [G]Bailey;
[D]When I grow rich, says the bells of Shore[G]ditch;
[C]When will that be? says the [G]bells of [D]Stepney;
[G]I do not know, says the [D7]great bell of [G]Bow.

{section: Ending}
[G]Here comes a [C]candle to [G]light you to [D]bed,
[G]And here comes a [C]chopper to [D7]chop off your [G]head.`,
    "Words and music: traditional English (anonymous); earliest printed version c. 1744 in Tommy Thumb's Pretty Song Book. Text as in The Baby's Opera, illustrated by Walter Crane (1845–1915), engraved by Edmund Evans, 1877 (1900 edition). Complete text of that edition. Source: https://en.wikisource.org/wiki/The_Baby%27s_Opera_(1900)/Oranges_and_Lemons ; https://en.wikipedia.org/wiki/Oranges_and_Lemons",
  ],
  [
    "rock-a-bye",
    "Rock-a-bye Baby",
    "G",
    90,
    `{section: Verse}
[G]Rock-a-bye, baby, on the [D7]tree top,
When the wind blows the cradle will [G]rock,
When the wind lulls, the [C]cradle will fall,
[G]Down will come [D7]baby and cradle and [G]all.

{section: Verse (repeat)}
[G]Rock-a-bye, baby, on the [D7]tree top,
When the wind blows the cradle will [G]rock,
When the wind lulls, the [C]cradle will fall,
[G]Down will come [D7]baby and cradle and [G]all.`,
    "Words: traditional English nursery rhyme (anonymous), first printed in Mother Goose's Melody, London, c. 1765; text as in Sabine Baring-Gould (1834–1924), A Book of Nursery Songs and Rhymes, 1895. Music: the familiar 19th-century lullaby tune, sometimes credited to Effie Crockett or Charles Dupee Blake. Complete rhyme. Source: https://en.wikisource.org/wiki/A_Book_of_Nursery_Songs_and_Rhymes/Rock-a-bye,_baby,_on_the_tree_top ; https://en.wikisource.org/wiki/Rock-a-bye_Baby",
  ],
  [
    "mulberry-bush",
    "Here We Go Round the Mulberry Bush",
    "G",
    110,
    `{section: Chorus}
[G]Here we go round the mulberry bush,
The [D]mulberry bush, the [G]mulberry bush;
[G]Here we go round the mulberry bush,
[D7]On a cold and frosty [G]morning.

{section: Verse 1}
[G]This is the way we wash our hands,
[D]Wash our hands, [G]wash our hands;
[G]This is the way we wash our hands,
[D7]On a cold and frosty [G]morning.

{section: Verse 2}
[G]This is the way we wash our clothes,
[D]Wash our clothes, [G]wash our clothes;
[G]This is the way we wash our clothes,
[D7]On a cold and frosty [G]morning.

{section: Verse 3}
[G]This is the way we go to school,
[D]Go to school, [G]go to school;
[G]This is the way we go to school,
[D7]On a cold and frosty [G]morning.

{section: Chorus}
[G]Here we go round the mulberry bush,
The [D]mulberry bush, the [G]mulberry bush;
[G]Here we go round the mulberry bush,
[D7]On a cold and frosty [G]morning.`,
    'Words and music: traditional English singing game (anonymous), first recorded by James Orchard Halliwell in 1849. Text as in "The Nursery Rhymes of Mother Goose", illustrated by Arthur Rackham (1867–1939), St. Nicholas, vol. 40, 1913. Opening verse and three action verses. Source: https://en.wikisource.org/wiki/St._Nicholas/Volume_40/Number_12/Mother_Goose ; https://en.wikipedia.org/wiki/Here_We_Go_Round_the_Mulberry_Bush',
  ],
  [
    "hickory-dickory",
    "Hickory Dickory Dock",
    "G",
    100,
    `{section: Verse}
[G]Hickory, dickory, [D]dock!
The [G]mouse ran up the [D]clock;
The [G]clock struck [C]one,
And [G]down he [D]run,
[D7]Hickory, dickory, [G]dock!

{section: Verse (repeat)}
[G]Hickory, dickory, [D]dock!
The [G]mouse ran up the [D]clock;
The [G]clock struck [C]one,
And [G]down he [D]run,
[D7]Hickory, dickory, [G]dock!`,
    "Words: traditional English nursery rhyme (anonymous), earliest version in Tommy Thumb's Pretty Song Book, London, 1744; text as in Blanche Fisher Wright, The Real Mother Goose, Rand McNally, 1916. Complete rhyme. Source: https://en.wikisource.org/wiki/The_Real_Mother_Goose/The_Mouse_and_the_Clock ; https://en.wikipedia.org/wiki/Hickory_Dickory_Dock",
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
