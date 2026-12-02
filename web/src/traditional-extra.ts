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
  [
    "nobody-knows-trouble",
    "Nobody Knows the Trouble I See",
    "G",
    76,
    `{section: Chorus}
[G]Nobody knows the [C]trouble I [G]see, Lord,
[G]Nobody knows the [D]trouble I see;
[G]Nobody knows the [C]trouble I [G]see, Lord,
[G]Nobody [D7]knows like [G]Jesus.

{section: Verse 1}
[G]Brothers, will you [C]pray for [G]me?
[G]Brothers, will you [D]pray for me?
[G]Brothers, will you [C]pray for [G]me,
And [G]help me to [D7]drive old Satan a[G]way.

{section: Verse 2}
[G]Sisters, will you [C]pray for [G]me?
[G]Sisters, will you [D]pray for me?
[G]Sisters, will you [C]pray for [G]me,
And [G]help me to [D7]drive old Satan a[G]way.

{section: Verse 3}
[G]Preachers, will you [C]pray for [G]me?
[G]Preachers, will you [D]pray for me?
[G]Preachers, will you [C]pray for [G]me,
And [G]help me to [D7]drive old Satan a[G]way.

{section: Chorus}
[G]Nobody knows the [C]trouble I [G]see, Lord,
[G]Nobody knows the [D]trouble I see;
[G]Nobody knows the [C]trouble I [G]see, Lord,
[G]Nobody [D7]knows like [G]Jesus.`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, No. 1, Nobody Knows the Trouble I See; the later variant Nobody Knows the Trouble I've Seen has a different text and tune. Chorus and verses 1, 2 and 4 of that printing. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "steal-away",
    "Steal Away",
    "G",
    66,
    `{section: Chorus}
[G]Steal away, steal a[C]way, steal a[G]way to Jesus!
[G]Steal away, steal away [D]home,
I [G]hain't got [D7]long to stay [G]here.

{section: Verse 1}
[G]My Lord calls me, He [C]calls me by the [G]thunder;
The [G]trumpet sounds it [Em]in my [D]soul:
I [G]hain't got [D7]long to stay [G]here.

{section: Verse 2}
[G]Green trees are bending, Poor [C]sinners stand [G]trembling;
The [G]trumpet sounds it [Em]in my [D]soul:
I [G]hain't got [D7]long to stay [G]here.

{section: Verse 3}
[G]My Lord calls me, He [C]calls me by the [G]lightning;
The [G]trumpet sounds it [Em]in my [D]soul:
I [G]hain't got [D7]long to stay [G]here.

{section: Verse 4}
[G]Tombstones are bursting, Poor [C]sinners are [G]trembling;
The [G]trumpet sounds it [Em]in my [D]soul:
I [G]hain't got [D7]long to stay [G]here.

{section: Chorus}
[G]Steal away, steal a[C]way, steal a[G]way to Jesus!
[G]Steal away, steal away [D]home,
I [G]hain't got [D7]long to stay [G]here.`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, Steal Away. Chorus and all four verses of that printing. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "go-down-moses",
    "Go Down, Moses",
    "Em",
    72,
    `{section: Verse 1}
[Em]When Israel was in Egypt's land:
[B7]Let my people [Em]go,
[Em]Oppressed so hard they could not stand,
[B7]Let my people [Em]go.

{section: Chorus}
[Em]Go down, [B7]Moses,
[Em]Way down in Egypt land,
[Em]Tell old [Am]Pharaoh,
[Em]Let my [B7]people [Em]go.

{section: Verse 2}
[Em]Thus saith the Lord, bold Moses said,
[B7]Let my people [Em]go;
[Em]If not I'll smite your first-born dead,
[B7]Let my people [Em]go.

{section: Verse 3}
[Em]No more shall they in bondage toil,
[B7]Let my people [Em]go;
[Em]Let them come out with Egypt's spoil,
[B7]Let my people [Em]go.

{section: Verse 4}
[Em]Jordan shall stand up like a wall,
[B7]Let my people [Em]go;
[Em]And the walls of Jericho shall fall,
[B7]Let my people [Em]go.

{section: Chorus}
[Em]Go down, [B7]Moses,
[Em]Way down in Egypt land,
[Em]Tell old [Am]Pharaoh,
[Em]Let my [B7]people [Em]go.`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, No. 19, Go Down, Moses (ole Pharoh spelled old Pharaoh). Verses 1, 2, 3 and 14 of the 25 printed, with chorus. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "deliver-daniel",
    "Didn't My Lord Deliver Daniel",
    "Dm",
    100,
    `{section: Chorus}
[Dm]Didn't my Lord deliver Daniel,
[A7]D'liver Daniel, [Dm]d'liver Daniel,
[Dm]Didn't my Lord deliver [A7]Daniel,
And [Dm]why not every man?

{section: Verse 1}
[F]He delivered Daniel from the [C]lion's den,
[F]Jonah from the belly of the [C]whale,
And the [F]Hebrew children from the [Bb]fiery furnace,
And [Dm]why not [A7]every [Dm]man?

{section: Verse 2}
[F]The moon run down in a [C]purple stream,
The [F]sun forbear to [C]shine,
And [F]every star dis[Bb]appear,
[Dm]King Jesus [A7]shall be [Dm]mine.

{section: Verse 3}
[F]The wind blows East, and the [C]wind blows West,
It [F]blows like the judgment [C]day,
And [F]every poor soul that [Bb]never did pray
'Ll [Dm]be glad to [A7]pray that [Dm]day.

{section: Verse 4}
I [F]set my foot on the [C]Gospel ship,
And the [F]ship it begin to [C]sail,
It [F]landed me over on [Bb]Canaan's shore,
And I'll [Dm]never come [A7]back any [Dm]more.

{section: Chorus}
[Dm]Didn't my Lord deliver Daniel,
[A7]D'liver Daniel, [Dm]d'liver Daniel,
[Dm]Didn't my Lord deliver [A7]Daniel,
And [Dm]why not every man?`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, No. 10, Didn't My Lord Deliver Daniel. Chorus and all four verses of that printing. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "motherless-child",
    "Sometimes I Feel Like a Motherless Child",
    "Dm",
    60,
    `{section: Verse 1}
[Dm]Sometimes I feel like a [Gm]motherless [Dm]child,
[Dm]Sometimes I feel like a [Gm]motherless [A7]child,
[Dm]Sometimes I feel like a [Gm]motherless [Dm]child,
A [F]long ways from [A7]home,
True be[Gm]liever,
A [Dm]long ways [A7]from [Dm]home.

{section: Verse 2}
[Dm]If this was [Gm]judgment [Dm]day,
[Dm]If this was [Gm]judgment [A7]day,
[Dm]If this was [Gm]judgment [Dm]day,
Every [F]little soul would [A7]pray,
True be[Gm]liever,
Every [Dm]little [A7]soul would [Dm]pray.

{section: Verse 3}
[Dm]Sometimes I feel like I'm [Gm]almost [Dm]gone,
[Dm]Sometimes I feel like I'm [Gm]almost [A7]gone,
[Dm]Sometimes I feel like I'm [Gm]almost [Dm]gone,
Way [F]up in the heavenly [A7]land,
True be[Gm]liever,
Way [Dm]up in the [A7]heavenly [Dm]land.`,
    "Words and music: African American spiritual (anonymous). Text as in Religious Folk Songs of the Negro as Sung on the Plantations, arranged by the musical directors of the Hampton Normal and Agricultural Institute from the original edition by Thomas P. Fenner, Hampton, Va., 1909, Sometimes I Feel Like a Motherless Child; all three verses, spelling normalized (almos', Hebbenly lan'). Source: https://archive.org/details/religiousfolkson00fenn",
  ],
  [
    "were-you-there",
    "Were You There",
    "D",
    63,
    `{section: Verse 1}
[D]Were you there when they [G]crucified my [D]Lord? (Were you there?)
[D]Were you there when they [Bm]crucified my [A]Lord? (Were you there?)
[D]Sometimes it [D7]causes me to [G]tremble, [Gm]tremble, [D]tremble,
[D]Were you there when they [A7]crucified my [D]Lord?

{section: Verse 2}
[D]Were you there when they [G]nailed Him to the [D]tree? (Were you there?)
[D]Were you there when they [Bm]nailed Him to the [A]tree? (Were you there?)
[D]Sometimes it [D7]causes me to [G]tremble, [Gm]tremble, [D]tremble,
[D]Were you there when they [A7]nailed Him to the [D]tree?

{section: Verse 3}
[D]Were you there when they [G]pierced Him in His [D]side? (Were you there?)
[D]Were you there when they [Bm]pierced Him in His [A]side? (Were you there?)
[D]Sometimes it [D7]causes me to [G]tremble, [Gm]tremble, [D]tremble,
[D]Were you there when they [A7]pierced Him in His [D]side?

{section: Verse 4}
[D]Were you there when the [G]sun refused to [D]shine? (Were you there?)
[D]Were you there when the [Bm]sun refused to [A]shine? (Were you there?)
[D]Sometimes it [D7]causes me to [G]tremble, [Gm]tremble, [D]tremble,
[D]Were you there when the [A7]sun refused to [D]shine?

{section: Verse 5}
[D]Were you there when they [G]laid Him in the [D]tomb? (Were you there?)
[D]Were you there when they [Bm]laid Him in the [A]tomb? (Were you there?)
[D]Sometimes it [D7]causes me to [G]tremble, [Gm]tremble, [D]tremble,
[D]Were you there when they [A7]laid Him in the [D]tomb?`,
    "Words and music: African American spiritual (anonymous); first printed in W. E. Barton, Old Plantation Hymns, 1899. Text as in Songs and Spirituals of Negro Composition for Revivals and Congregational Singing, selected by B. E. Mitchell, arranged by E. C. Deas, The Overton-Hygienic Co., Chicago, 1921, No. 7, Were You There? All five verses of that printing. Source: https://archive.org/details/songsspiritualso00unse ; https://archive.org/details/cu31924066563655",
  ],
  [
    "ezekiel-saw-wheel",
    "Ezekiel Saw the Wheel",
    "G",
    112,
    `{section: Chorus}
[G]Ezekiel saw the wheel,
'Way up in the [D7]middle of the air,
[G]Ezekiel saw the wheel,
'Way in the [D7]middle of the [G]air;
And the [C]little wheel run by faith,
And the [G]big wheel run by the grace of God,
'Tis a [D7]wheel in a wheel,
'Way in the [D7]middle of the [G]air.

{section: Verse 1}
[G]Some go to church for to sing and shout,
'Way in the [D7]middle of the [G]air;
[G]Before six months they are all turned out,
'Way in the [D7]middle of the [G]air.

{section: Verse 2}
[G]Let me tell you what a hypocrite'll do,
'Way in the [D7]middle of the [G]air;
[G]He'll talk about me and he'll talk about you,
'Way in the [D7]middle of the [G]air.

{section: Verse 3}
[G]One of these days, about twelve o'clock,
'Way in the [D7]middle of the [G]air;
[G]This old world going to reel and rock,
'Way in the [D7]middle of the [G]air.

{section: Chorus}
[G]Ezekiel saw the wheel,
'Way up in the [D7]middle of the air,
[G]Ezekiel saw the wheel,
'Way in the [D7]middle of the [G]air;
And the [C]little wheel run by faith,
And the [G]big wheel run by the grace of God,
'Tis a [D7]wheel in a wheel,
'Way in the [D7]middle of the [G]air.`,
    "Words and music: African American spiritual (anonymous). Text as in Religious Folk Songs of the Negro as Sung on the Plantations, arranged by the musical directors of the Hampton Normal and Agricultural Institute from the original edition by Thomas P. Fenner, Hampton, Va., 1909, Ezekiel Saw de Wheel; chorus and all three verses, spelling normalized (de, ob, fo', gwine). Source: https://archive.org/details/religiousfolkson00fenn",
  ],
  [
    "balm-in-gilead",
    "There Is a Balm in Gilead",
    "G",
    66,
    `{section: Chorus}
[G]There is a [C]balm in [G]Gilead,
To [Em]make the [A7]wounded [D]whole;
[G]There is a [C]balm in [G]Gilead,
To [D7]heal the sin-sick [G]soul.

{section: Verse 1}
[G]Sometimes I feel dis[C]couraged,
And [G]think my work's in [D]vain,
But [G]then the Holy [C]Spirit
Re[G]vives my [D7]soul a[G]gain.

{section: Chorus}
[G]There is a [C]balm in [G]Gilead,
To [Em]make the [A7]wounded [D]whole;
[G]There is a [C]balm in [G]Gilead,
To [D7]heal the sin-sick [G]soul.

{section: Verse 2}
If [G]you cannot preach like [C]Peter,
If [G]you cannot pray like [D]Paul,
Go [G]home and tell your [C]neighbour,
He [G]died to [D7]save us [G]all.

{section: Chorus}
[G]There is a [C]balm in [G]Gilead,
To [Em]make the [A7]wounded [D]whole;
[G]There is a [C]balm in [G]Gilead,
To [D7]heal the sin-sick [G]soul.`,
    "Words and music: African American spiritual (anonymous). Text as in Harry T. Burleigh (1866–1949), Balm in Gilead, arrangement for solo voice, G. Ricordi & Co., copyright 1919, as bound in Ricordi's Negro Spirituals albums. Chorus and both verses of that arrangement. Source: https://archive.org/details/negrospirituals01burl ; https://archive.org/details/celebratednegros01unse",
  ],
  [
    "jacobs-ladder",
    "We Are Climbing Jacob's Ladder",
    "G",
    76,
    `{section: Verse 1}
[G]We are climbing [C]Jacob's [G]ladder,
[G]We are climbing [Em]Jacob's [D]ladder,
[G]We are climbing [C]Jacob's [G]ladder,
[G]Soldier [D7]of the [G]cross.

{section: Verse 2}
[G]Every round goes [C]higher and [G]higher,
[G]Every round goes [Em]higher and [D]higher,
[G]Every round goes [C]higher and [G]higher,
[G]Soldier [D7]of the [G]cross.

{section: Verse 3}
[G]Sinner, do you [C]love my [G]Jesus?
[G]Sinner, do you [Em]love my [D]Jesus?
[G]Sinner, do you [C]love my [G]Jesus?
[G]Soldier [D7]of the [G]cross.

{section: Verse 4}
[G]If you love Him, [C]why not [G]serve Him?
[G]If you love Him, [Em]why not [D]serve Him?
[G]If you love Him, [C]why not [G]serve Him?
[G]Soldier [D7]of the [G]cross.

{section: Verse 5}
[G]We are climbing [C]higher and [G]higher,
[G]We are climbing [Em]higher and [D]higher,
[G]We are climbing [C]higher and [G]higher,
[G]Soldier [D7]of the [G]cross.`,
    "Words and music: African American spiritual (anonymous). Text as in Religious Folk Songs of the Negro as Sung on the Plantations, arranged by the musical directors of the Hampton Normal and Agricultural Institute from the original edition by Thomas P. Fenner, Hampton, Va., 1909, Jacob's Ladder. Verses 1, 2, 3, 4 and 6 of the six printed. Source: https://archive.org/details/religiousfolkson00fenn",
  ],
  [
    "need-of-prayer",
    "Standin' in the Need of Prayer",
    "G",
    88,
    `{section: Chorus}
[G]It's me, it's me, it's me, O [C]Lord,
[G]Standin' in the need of [D7]prayer;
[G]It's me, it's me, it's me, O [C]Lord,
And I'm [G]standin' in the [D7]need of [G]prayer.

{section: Verse 1}
[G]Not my brother, nor my sister, but it's [C]me, O Lord,
[G]Standin' in the need of [D7]prayer;
[G]Not my brother, nor my sister, but it's [C]me, O Lord,
[G]Standin' in the [D7]need of [G]prayer.

{section: Verse 2}
[G]Not the preacher nor the deacon, but it's [C]me, O Lord,
[G]Standin' in the need of [D7]prayer;
[G]Not the preacher nor the deacon, but it's [C]me, O Lord,
[G]Standin' in the [D7]need of [G]prayer.

{section: Verse 3}
[G]Not the stranger, nor my neighbor, but it's [C]me, O Lord,
[G]Standin' in the need of [D7]prayer;
[G]Not the stranger, nor my neighbor, but it's [C]me, O Lord,
[G]Standin' in the [D7]need of [G]prayer.

{section: Chorus}
[G]It's me, it's me, it's me, O [C]Lord,
[G]Standin' in the need of [D7]prayer;
[G]It's me, it's me, it's me, O [C]Lord,
And I'm [G]standin' in the [D7]need of [G]prayer.`,
    "Words and music: African American spiritual (anonymous). Verses as in Rodeheaver's Plantation Melodies, Chicago, 1918, Standin' in the Need of Prayer (verses 1, 2 and 4 of four); chorus as in J. W. and J. R. Johnson, The Book of American Negro Spirituals, 1925, It's Me, O Lord (spelling normalized). Source: https://archive.org/details/rodeheavers-plantation-melodies-1918 ; https://archive.org/details/31761097696793",
  ],
  [
    "old-time-religion",
    "This Old Time Religion",
    "G",
    96,
    `{section: Chorus}
[G]Oh! this old time religion,
This old time re[D]ligion,
[G]This old time re[C]ligion,
It is [G]good e[D7]nough for [G]me.

{section: Verse 1}
[G]It is good for the mourner,
It is good for the [D]mourner,
It is [G]good for the [C]mourner,
It is [G]good e[D7]nough for [G]me.

{section: Verse 2}
[G]It will carry you home to heaven,
It will carry you home to [D]heaven,
It will [G]carry you home to [C]heaven,
It is [G]good e[D7]nough for [G]me.

{section: Verse 3}
[G]It brought me out of bondage,
It brought me out of [D]bondage,
It [G]brought me out of [C]bondage,
It is [G]good e[D7]nough for [G]me.

{section: Verse 4}
[G]It is good when you are in trouble,
It is good when you are in [D]trouble,
It is [G]good when you are in [C]trouble,
It is [G]good e[D7]nough for [G]me.

{section: Chorus}
[G]Oh! this old time religion,
This old time re[D]ligion,
[G]This old time re[C]ligion,
It is [G]good e[D7]nough for [G]me.`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, No. 38, This Old Time Religion. Chorus and all four verses of that printing. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "gospel-train",
    "The Gospel Train (Get On Board, Children)",
    "G",
    108,
    `{section: Verse 1}
[G]The gospel train is coming,
I hear it just at [D]hand,
[G]I hear the car wheels moving,
And [D7]rumbling through the [G]land.

{section: Chorus}
[G]Get on board, children,
[C]Get on board, [G]children,
[G]Get on board, children,
For there's [D7]room for many a [G]more.

{section: Verse 2}
[G]No signal for another train
To follow on the [D]line,
[G]O, sinner, you're forever lost,
If [D7]once you're left be[G]hind.

{section: Verse 3}
[G]She's nearing now the station,
O, sinner, don't be [D]vain,
But [G]come and get your ticket,
And [D7]be ready for the [G]train.

{section: Verse 4}
[G]The fare is cheap and all can go,
The rich and poor are [D]there,
[G]No second-class on board the train,
No [D7]difference in the [G]fare.

{section: Chorus}
[G]Get on board, children,
[C]Get on board, [G]children,
[G]Get on board, children,
For there's [D7]room for many a [G]more.`,
    "Words and music: African American spiritual (anonymous). Text as in J. B. T. Marsh, The Story of the Jubilee Singers, with Their Songs (Fisk Jubilee Singers), Boston, 1880, The Gospel Train (the song later printed as Get On Board, Little Children). Verses 1, 3, 5 and 6 of nine, with chorus. Source: https://archive.org/details/storyofjubileesi02mars",
  ],
  [
    "rock-of-ages",
    "Rock of Ages",
    "D",
    72,
    `{section: Verse 1}
[D]Rock of Ages, [A7]cleft for [D]me,
[D]Let me [G]hide my[D]self in [A7]thee[D];
[A]Let the water [D]and the [A]blood,
[A]From thy riven [E7]side which [A]flowed,
[D]Be of sin the [G]double [D]cure,
[D]Cleanse me [G]from its [D]guilt and [A7]pow[D]er.

{section: Verse 2}
[D]Could my zeal no [A7]respite [D]know,
[D]Could my [G]tears for[D]ever [A7]flow[D],
[A]All for sin could [D]not a[A]tone,
[A]Thou must save, and [E7]thou a[A]lone;
[D]Nothing in my [G]hand I [D]bring,
[D]Simply [G]to thy [D]cross I [A7]cling[D].

{section: Verse 3}
[D]While I draw this [A7]fleeting [D]breath,
[D]When my [G]eyelids [D]close in [A7]death[D],
[A]When I soar to [D]worlds un[A]known
[A]See thee on thy [E7]judgment [A]throne,
[D]Rock of Ages, [G]cleft for [D]me,
[D]Let me [G]hide my[D]self in [A7]thee[D].`,
    "Words: Augustus Montague Toplady (1740–1778), 1776. Music: TOPLADY, Thomas Hastings (1784–1872), 1830. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920. All three stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Rock_of_Ages,_Cleft_for_Me",
  ],
  [
    "blessed-assurance",
    "Blessed Assurance",
    "D",
    92,
    `{section: Verse 1}
[D]Blessed assurance, [G]Jesus is [D]mine!
O what a foretaste of [E7]glory di[A]vine!
[D]Heir of salvation, [G]purchased of [D]God,
[G]Born of his [D]Spirit, [A7]washed in his [D]blood.

{section: Refrain}
[D]This is my story, [G]this is my [D]song,
Praising my Saviour [A]all the day long;
[D]This is my story, [G]this is my [D]song,
[G]Praising my [D]Saviour [A7]all the day [D]long.

{section: Verse 2}
[D]Perfect submission, [G]perfect de[D]light,
Visions of rapture now [E7]burst on my [A]sight.
[D]Angels descending, [G]bring from a[D]bove
[G]Echoes of [D]mercy, [A7]whispers of [D]love.

{section: Refrain}
[D]This is my story, [G]this is my [D]song,
Praising my Saviour [A]all the day long;
[D]This is my story, [G]this is my [D]song,
[G]Praising my [D]Saviour [A7]all the day [D]long.

{section: Verse 3}
[D]Perfect submission, [G]all is at [D]rest,
I in my Saviour am [E7]happy and [A]blest,
[D]Watching and waiting, [G]looking a[D]bove,
[G]Filled with his [D]goodness, [A7]lost in his [D]love.

{section: Refrain}
[D]This is my story, [G]this is my [D]song,
Praising my Saviour [A]all the day long;
[D]This is my story, [G]this is my [D]song,
[G]Praising my [D]Saviour [A7]all the day [D]long.`,
    "Words: Fanny J. Crosby (1820–1915), 1873. Music: ASSURANCE, Phoebe Palmer Knapp (Mrs. Joseph F. Knapp, 1839–1908), 1873. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920, No. 212. All three stanzas with refrain. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Blessed_Assurance,_Jesus_Is_Mine",
  ],
  [
    "leaning-everlasting-arms",
    "Leaning on the Everlasting Arms",
    "G",
    100,
    `{section: Verse 1}
[G]What a fellowship, what a joy divine,
[C]Leaning on the [G]everlasting [D]arms;
[G]What a blessedness, what a peace is mine,
[C]Leaning [G]on the [D7]everlasting [G]arms.

{section: Refrain}
[G]Leaning, [D7]leaning, safe and secure from all a[G]larms;
[G]Leaning, [C]leaning, [G]leaning on the [D7]everlasting [G]arms.

{section: Verse 2}
[G]O how sweet to walk in this pilgrim way,
[C]Leaning on the [G]everlasting [D]arms;
[G]O how bright the path grows from day to day,
[C]Leaning [G]on the [D7]everlasting [G]arms.

{section: Refrain}
[G]Leaning, [D7]leaning, safe and secure from all a[G]larms;
[G]Leaning, [C]leaning, [G]leaning on the [D7]everlasting [G]arms.

{section: Verse 3}
[G]What have I to dread, what have I to fear,
[C]Leaning on the [G]everlasting [D]arms;
[G]I have blessed peace with my Lord so near,
[C]Leaning [G]on the [D7]everlasting [G]arms.

{section: Refrain}
[G]Leaning, [D7]leaning, safe and secure from all a[G]larms;
[G]Leaning, [C]leaning, [G]leaning on the [D7]everlasting [G]arms.`,
    "Words: Elisha A. Hoffman (1839–1929) and Anthony J. Showalter (1858–1924). Music: Anthony J. Showalter. Text as in The Glad Evangel for Revival, Camp, and Evangelistic Meetings, A. J. Showalter & Co., Dalton, Georgia, 1887. All three stanzas with refrain. Source: https://en.wikisource.org/wiki/Leaning_on_the_Everlasting_Arms",
  ],
  [
    "onward-christian-soldiers",
    "Onward, Christian Soldiers",
    "D",
    104,
    `{section: Verse 1}
[D]Onward, Christian soldiers, [A]Marching as to [D]war,
[D]With the cross of [Bm]Jesus [E7]Going on be[A]fore!
[A]Christ, the royal [D]Master, [E7]Leads against the [A]foe;
[D]Forward into [G]battle [D]See his [A7]banners [D]go.

{section: Refrain}
[D]Onward, Christian [G]soldiers, [D]Marching [A]as to [D]war,
[G]With the [D]cross of [G]Jesus [D]Going [A7]on be[D]fore!

{section: Verse 2}
[D]Like a mighty army [A]Moves the church of [D]God:
[D]Brothers, we are [Bm]treading [E7]Where the saints have [A]trod;
[A]We are not di[D]vided, [E7]All one body [A]we,
[D]One in hope and [G]doctrine, [D]One in [A7]chari[D]ty.

{section: Refrain}
[D]Onward, Christian [G]soldiers, [D]Marching [A]as to [D]war,
[G]With the [D]cross of [G]Jesus [D]Going [A7]on be[D]fore!

{section: Verse 3}
[D]Crowns and thrones may perish, [A]Kingdoms rise and [D]wane,
[D]But the church of [Bm]Jesus [E7]Constant will re[A]main;
[A]Gates of hell can [D]never [E7]'Gainst that church pre[A]vail;
[D]We have Christ's own [G]promise, [D]And that [A7]cannot [D]fail.

{section: Refrain}
[D]Onward, Christian [G]soldiers, [D]Marching [A]as to [D]war,
[G]With the [D]cross of [G]Jesus [D]Going [A7]on be[D]fore!

{section: Verse 4}
[D]Onward, then, ye people, [A]Join our happy [D]throng,
[D]Blend with ours your [Bm]voices [E7]In the triumph [A]song;
[A]Glory, laud, and [D]honor [E7]Unto Christ the [A]King!
[D]This through countless [G]ages [D]Men and [A7]angels [D]sing.

{section: Refrain}
[D]Onward, Christian [G]soldiers, [D]Marching [A]as to [D]war,
[G]With the [D]cross of [G]Jesus [D]Going [A7]on be[D]fore!`,
    "Words: Sabine Baring-Gould (1834–1924), 1865. Music: ST. GERTRUDE, Arthur S. Sullivan (1842–1900), 1871. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920, No. 132. All four stanzas of that printing with refrain. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Onward,_Christian_Soldiers",
  ],
  [
    "be-thou-my-vision",
    "Be Thou My Vision",
    "D",
    84,
    `{section: Verse 1}
[D]Be Thou my [G]Vision, O [D]Lord of my [Bm]heart,
[G]Naught is all [D]else to me, [Em]save that Thou [A]art.
[Bm]Thou my best [G]thought by [D]day and by [G]night,
[D]Waking or [Bm]sleeping, Thy [Em]presence [A7]my [D]light.

{section: Verse 2}
[D]Be Thou my [G]Wisdom, [D]Thou my true [Bm]Word;
[G]I ever [D]with Thee, Thou [Em]with me, [A]Lord.
[Bm]Thou my great [G]Father, [D]I thy dear [G]son;
[D]Thou in me [Bm]dwelling, [Em]I with [A7]Thee [D]one.

{section: Verse 3}
[D]Be Thou my [G]battle-shield, [D]sword for the [Bm]fight,
[G]Be Thou my [D]dignity, [Em]Thou my de[A]light.
[Bm]Thou my soul's [G]shelter, [D]Thou my high [G]tower;
[D]Raise Thou me [Bm]heavenward, [Em]Power of [A7]my [D]power.

{section: Verse 4}
[D]Riches I [G]heed not or [D]man's empty [Bm]praise,
[G]Thou mine in[D]heritance [Em]now and al[A]ways.
[Bm]Thou, and Thou [G]only, [D]first in my [G]heart,
[D]High King of [Bm]Heaven, my [Em]treasure [A7]Thou [D]art.

{section: Verse 5}
[D]With the High [G]King of heaven, [D]after victory [Bm]won,
[G]May I reach [D]heaven's joys, [Em]O Bright heaven's [A]Sun!
[Bm]Heart of my [G]own heart, [D]whatever be[G]fall,
[D]Still be my [Bm]Vision, O [Em]Ruler [A7]of [D]all.`,
    "Words: Old Irish prayer (anonymous, c. 8th century), translated into English prose by Mary E. Byrne, 1905, versified by Eleanor Hull (1860–1935) as A Prayer in The Poem-Book of the Gael, London, 1912. Music: SLANE, Irish traditional melody, set to this text in the Irish Church Hymnal, 1919. Lines 1–16 and 21–24 of Hull's 1912 text (lines 17–20 omitted); not the later hymnal revisions. Source: https://archive.org/details/poembookofgaeltr00hull",
  ],
  [
    "come-thou-fount",
    "Come, Thou Fount of Every Blessing",
    "D",
    92,
    `{section: Verse 1}
[D]Come, thou fount of [G]every [D]blessing,
[D]Tune my heart to [A]sing thy [D]grace;
[D]Streams of mercy, [G]never [D]ceasing,
[D]Call for songs of [A]loudest [D]praise.
[D]Teach me some me[G]lodious [A]sonnet,
[D]Sung by flaming [G]tongues a[A]bove;
[D]Praise thy mount; I'm [G]fixed up[D]on it,
[D]Mount of God's un[A7]changing [D]love!

{section: Verse 2}
[D]Here I raise my [G]Eben[D]ezer;
[D]Hither by thy [A]help I'm [D]come;
[D]And I hope, by [G]thy good [D]pleasure,
[D]Safely to ar[A]rive at [D]home.
[D]Jesus sought me [G]when a [A]stranger,
[D]Wandering from the [G]fold of [A]God;
[D]He, to rescue [G]me from [D]danger,
[D]Interposed with [A7]precious [D]blood.

{section: Verse 3}
[D]O to grace how [G]great a [D]debtor
[D]Daily I'm con[A]strained to [D]be!
[D]Let that grace now, [G]like a [D]fetter,
[D]Bind my wandering [A]heart to [D]thee.
[D]Prone to wander, [G]Lord, I [A]feel it;
[D]Prone to leave the [G]God I [A]love;
[D]Here's my heart; O [G]take and [D]seal it,
[D]Seal it from thy [A7]courts a[D]bove.`,
    "Words: Robert Robinson (1735–1790), 1758. Music: NETTLETON, first printed in John Wyeth's Repository of Sacred Music, Part Second, 1813. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920, No. 112. All three stanzas of that printing (my courts in the transcription read as thy). Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Come,_Thou_Fount_of_Every_Blessing",
  ],
  [
    "old-rugged-cross",
    "The Old Rugged Cross",
    "G",
    84,
    `{section: Verse 1}
On a [G]hill far away stood an [C]old rugged [G]cross,
The emblem of suff'ring and [D]shame;
And I [G]love that old cross where the [G7]dearest and [C]best
For a [G]world of lost [D7]sinners was [G]slain.

{section: Chorus}
So I'll [G]cherish the old rugged [G7]cross, [C]
Till my trophies at [G]last I lay down;
I will cling to the old rugged [C]cross,
And ex[G]change it some [D7]day for a [G]crown.

{section: Verse 2}
Oh, that [G]old rugged cross, so de[C]spised by the [G]world,
Has a wondrous attraction for [D]me;
For the [G]dear Lamb of God left His [G7]glory a[C]bove,
To [G]bear it to [D7]dark Calva[G]ry.

{section: Verse 3}
In the [G]old rugged cross, stained with [C]blood so di[G]vine,
A wondrous beauty I [D]see,
For 'twas [G]on that old cross Jesus [G7]suffered and [C]died,
To [G]pardon and [D7]sanctify [G]me.

{section: Verse 4}
To the [G]old rugged cross I will [C]ever be [G]true,
Its shame and reproach gladly [D]bear;
Then He'll [G]call me some day to my [G7]home far a[C]way,
Where His [G]glory for[D7]ever I'll [G]share.

{section: Chorus}
So I'll [G]cherish the old rugged [G7]cross, [C]
Till my trophies at [G]last I lay down;
I will cling to the old rugged [C]cross,
And ex[G]change it some [D7]day for a [G]crown.`,
    "Words and music: George Bennard (1873–1958), 1913 (copyright 1913, Homer A. Rodeheaver owner). Text as in Bennard's Melodies of Salvation, 1923, No. 93, checked against Harvest Hymns, 1924, No. 70. All four stanzas with chorus. Source: https://archive.org/details/bennardsmelodies00benn ; https://archive.org/details/harvesthymnssing00unse",
  ],
  [
    "blow-the-man-down",
    "Blow the Man Down",
    "G",
    104,
    `{section: Verse 1}
Oh [G]blow the man down, bullies, [D7]blow the man down.
To me [D7]way-ay, blow the man [G]down.
Oh [G]blow the man down, bullies, [D7]blow him away.
Oh [D7]gimme some time to blow the man [G]down.

{section: Verse 2}
We [G]went over the Bar on the [D7]thirteenth of May.
To me [D7]way-ay, blow the man [G]down.
The [G]Galloper jumped, and the [D7]gale came away.
Oh [D7]gimme some time to blow the man [G]down.

{section: Verse 3}
As [G]I was a-walking down [D7]Winchester Street,
To me [D7]way-ay, blow the man [G]down.
A [G]saucy young damsel I [D7]happened to meet.
Oh [D7]gimme some time to blow the man [G]down.

{section: Verse 4}
I [G]sez to her, "Polly, and [D7]how d'you do?"
To me [D7]way-ay, blow the man [G]down.
Sez [G]she, "None the better for [D7]seein' of you."
Oh [D7]gimme some time to blow the man [G]down.

{section: Verse 5}
So we'll [G]blow the man up, and we'll [D7]blow the man down.
To me [D7]way-ay, blow the man [G]down.
And we'll [G]blow him away into [D7]Liverpool Town.
Oh [D7]gimme some time to blow the man [G]down.`,
    "Words and music: traditional halliard shanty (anonymous). Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 16. Verses 1, 2, 4, 5 and 7. Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774",
  ],
  [
    "south-australia",
    "South Australia (Rolling King)",
    "G",
    112,
    `{section: Verse 1}
[G]South Australia is my home,
[D]Heave away, heave a[G]way!
[G]South Australia is my home,
I'm [D]bound for South Aus[G]tralia!

{section: Chorus}
[G]Heave away, heave away,
[C]Heave away, you [G]rolling king,
I'm [D]bound for South Aus[G]tralia!

{section: Verse 2}
There [G]ain't but the one thing grieves my mind,
[D]Heave away, heave a[G]way!
To [G]leave my wife and child behind,
I'm [D]bound for South Aus[G]tralia!

{section: Verse 3}
My [G]wife is standing on the quay;
[D]Heave away, heave a[G]way!
The [G]tears do start as she waves to me,
I'm [D]bound for South Aus[G]tralia!

{section: Verse 4}
Now [G]fare you well and fare you well;
[D]Heave away, heave a[G]way!
Now [G]fare you well, I wish you well,
I'm [D]bound for South Aus[G]tralia!`,
    'Words and music: traditional capstan shanty (anonymous), from the days of the London–Australia wool clippers. Text as in Joanna C. Colcord, Roll and Go: Songs of American Sailormen, Bobbs-Merrill, 1924, "Rolling King". Complete text as printed, with the chorus after each verse. Source: https://archive.org/details/roll-and-go_202403 ; https://archive.org/download/roll-and-go_202403/roll-and-go_djvu.txt',
  ],
  [
    "haul-away-joe",
    "Haul Away, Joe",
    "G",
    108,
    `{section: Chorus}
[G]Way, haul away, we'll [D]haul away the [G]bowlin',
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 1}
[G]Way, haul away, the [D]packet is a-[G]rollin',
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 2}
[G]Way, haul away, we'll [D]hang and haul to[G]gether,
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 3}
[G]Way, haul away, we'll [D]haul for better [G]weather,
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 4}
[G]Geordie Charlton had a pig, and [D]it was double [G]jointed,
[G]Way, haul away, [D]haul away, [G]Joe.
He [G]took it to the blacksmith's shop to [D]get its trotters [G]pointed,
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 5}
King [G]Louis was the king o' France be[D]fore the Revo[G]lution,
[G]Way, haul away, [D]haul away, [G]Joe.
King [G]Louis got his head cut off, and [D]spoiled his Consti[G]tution,
[G]Way, haul away, [D]haul away, [G]Joe.

{section: Verse 6}
Oh [G]when I was a little boy and [D]so my mother [G]told me,
[G]Way, haul away, [D]haul away, [G]Joe.
That [G]if I didn't kiss the girls my [D]lips would all go [G]mouldy,
[G]Way, haul away, [D]haul away, [G]Joe.`,
    "Words and music: traditional fore-sheet shanty (anonymous). Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 28. Verses 1–4 and 7–12 (verse 5's slur and the scolding-wife verses omitted). Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774",
  ],
  [
    "rio-grande",
    "Bound for the Rio Grande",
    "G",
    100,
    `{section: Verse 1}
I'll [G]sing you a song of the fish of the [D]sea,
Oh [G]Rio!
I'll [G]sing you a song of the fish of the [D]sea
And we're [G]bound for the [D]Rio [G]Grande.

{section: Chorus}
Then a[G]way, love, a[C]way,
'Way [G]down Ri[D]o,
So [G]fare ye well my [C]pretty young [G]gel,
For we're [D]bound for the Rio [G]Grande.

{section: Verse 2}
Sing [G]good-bye to Sally, and good-bye to [D]Sue,
Oh [G]Rio!
And [G]you who are listening, good-bye to [D]you.
And we're [G]bound for the [D]Rio [G]Grande.

{section: Verse 3}
Our [G]ship went sailing out over the [D]Bar
Oh [G]Rio!
And we [G]pointed her nose for the South-er-en [D]Star.
And we're [G]bound for the [D]Rio [G]Grande.

{section: Verse 4}
Fare[G]well and adieu to you ladies of [D]Spain
Oh [G]Rio!
And we're [G]all of us coming to see you a[D]gain.
And we're [G]bound for the [D]Rio [G]Grande.

{section: Verse 5}
I [G]said farewell to Kitty my [D]dear,
Oh [G]Rio!
And she [G]waved her white hand as we passed the South [D]Pier.
And we're [G]bound for the [D]Rio [G]Grande.`,
    "Words and music: traditional windlass and capstan shanty (anonymous). Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 2. Verses 1–5. Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774",
  ],
  [
    "a-roving",
    "A-Roving",
    "G",
    104,
    `{section: Verse 1}
In [G]Amsterdam there lived a maid—
[D]Mark well what I do [G]say!
In [G]Amsterdam there lived a maid
And [C]she was mistress [D]of her trade,
And I'll [G]go no more a-[D]roving with you, fair [G]maid!

{section: Chorus}
A-[G]roving, a-[C]roving,
Since [G]roving's been my [D]ru-i-in,
I'll [G]go no more a-[D]roving with you, fair [G]maid!

{section: Verse 2}
Her [G]eyes are like two stars so bright,
[D]Mark well what I do [G]say!
Her [G]eyes are like two stars so bright,
Her [C]face is fair, her [D]step is light,
And I'll [G]go no more a-[D]roving with you, fair [G]maid!

{section: Verse 3}
Her [G]cheeks are like the rosebuds red;
[D]Mark well what I do [G]say!
Her [G]cheeks are like the rosebuds red;
There's [C]wealth of hair up[D]on her head,
And I'll [G]go no more a-[D]roving with you, fair [G]maid!`,
    'Words and music: traditional capstan shanty (anonymous); the refrain goes back to Thomas Heywood\'s The Rape of Lucrece (1608). Text as in Joanna C. Colcord, Roll and Go: Songs of American Sailormen, Bobbs-Merrill, 1924, "A Roving". Complete text as printed. Source: https://archive.org/details/roll-and-go_202403 ; https://archive.org/download/roll-and-go_202403/roll-and-go_djvu.txt',
  ],
  [
    "rolling-down-to-old-maui",
    "Rolling Down to Old Maui",
    "G",
    96,
    `{section: Verse 1}
[G]Once more we sail with a [C]favoring [G]gale
A-bounding o'er the [D]main,
And [G]soon the hills of the [C]tropic [G]clime
Will [D]be in view a[G]gain.
Six [G]sluggish months have [C]passed a[G]way
Since from your shores sailed [D]we,
But [G]now we're bound from the [C]Arctic [G]ground
[D]Rolling down to old Ma[G]ui.

{section: Chorus}
[G]Rolling down to old [C]Maui, my [G]boys,
Rolling down to old Ma[D]ui,
But [G]now we're bound from the [C]Arctic [G]ground,
[D]Rolling down to old Ma[G]ui.

{section: Verse 2}
We will [G]heave our lead where old [C]Diamond [G]Head
Looms up on old O[D]ahu,
Our [G]masts and rigging are [C]covered with [G]ice,
Our [D]decks are filled with [G]snow.
The [G]hoary head of the [C]Sea Gull [G]Isles
That decks the Arctic [D]Sea,
Are [G]many and many leagues [C]a[G]stern
[D]Since we steered for old Ma[G]ui.

{section: Verse 3}
O [G]welcome the seas and the [C]fragrant [G]breeze
Laden with odors [D]rare,
And the [G]pretty maids in the [C]sunny [G]glades
Who are [D]gentle, kind and [G]fair,
And their [G]pretty eyes, even [C]now look [G]out,
Hoping some day to [D]see
Our [G]snow-white sails be[C]fore the [G]gales
[D]Rolling down to old Ma[G]ui.

{section: Verse 4}
[G]Once more we sail with a [C]favoring [G]gale
Toward our distant [D]home,
Our [G]mainmast sprung, we're [C]almost [G]done,
Still we [D]ride the ocean's [G]foam.
Our [G]stun'sail booms are [C]carried a[G]way,
What care we for that [D]sound,
A [G]living gale is [C]after [G]us,
Hur[D]rah! We're homeward [G]bound.`,
    'Words: traditional American whaling song (anonymous), a favourite of the Arctic bowhead whalemen. Text as in Joanna C. Colcord, Roll and Go: Songs of American Sailormen, Bobbs-Merrill, 1924 ("Maui" pronounced "Mo-hee"). Complete text as printed. Colcord prints no tune; chords follow the melody as commonly sung. Source: https://archive.org/details/roll-and-go_202403 ; https://archive.org/download/roll-and-go_202403/roll-and-go_djvu.txt',
  ],
  [
    "sally-brown",
    "Sally Brown",
    "G",
    100,
    `{section: Verse 1}
[G]Sally Brown she has a [D]daughter.
[D7]Way ay-y [G]roll and go.
[G]Sent me sailin' 'cross the [D]water.
[D7]Spend my money on [G]Sally Brown.

{section: Verse 2}
[G]Seven long years I courted [D]Sally.
[D7]Way ay-y [G]roll and go.
[G]Seven long years I courted [D]Sally.
[D7]Spend my money on [G]Sally Brown.

{section: Verse 3}
[G]Sally Brown I'm bound to [D]leave you
[D7]Way ay-y [G]roll and go.
[G]Sally Brown I'll not de[D]ceive you.
[D7]Spend my money on [G]Sally Brown.

{section: Verse 4}
[G]Sally she's a 'Badian [D]beauty.
[D7]Way ay-y [G]roll and go.
[G]Sally she's a 'Badian [D]beauty.
[D7]Spend my money on [G]Sally Brown.`,
    "Words and music: traditional windlass and capstan shanty (anonymous). Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 7 ('Badian = Barbadian). Verses 2–5 (verses with dated racial terms omitted). Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774",
  ],
  [
    "whiskey-johnny",
    "Whiskey Johnny",
    "G",
    104,
    `{section: Verse 1}
Oh [G]whisky is the life of [D]man.
[D7]Whiskey [G]Johnny.
Oh [G]whisky is the life of [C]man.
[D7]Whisky for my [G]Johnny.

{section: Verse 2}
Oh [G]whisky makes me pawn my [D]clothes.
[D7]Whiskey [G]Johnny.
And [G]whisky gave me this red [C]nose.
[D7]Whisky for my [G]Johnny.

{section: Verse 3}
Oh [G]whisky up, and whisky [D]down.
[D7]Whiskey [G]Johnny.
And [G]whisky all around the [C]town.
[D7]Whisky for my [G]Johnny.

{section: Verse 4}
Oh [G]whisky here and whisky [D]there.
[D7]Whiskey [G]Johnny.
It's [G]I'll have whisky every[C]where.
[D7]Whisky for my [G]Johnny.

{section: Verse 5}
Oh [G]whisky is the life of [D]man.
[D7]Whiskey [G]Johnny.
It's [G]whisky in an old tin [C]can.
[D7]Whisky for my [G]Johnny.`,
    'Words and music: traditional halliard shanty (anonymous). Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 25 "Whisky Johnny". Verses 1, 2, 4, 5 and 6. Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774',
  ],
  [
    "roll-the-old-chariot",
    "Roll the Old Chariot",
    "G",
    112,
    `{section: Verse 1}
We'll [G]roll, we'll roll the chariot along,
We'll roll, we'll roll the [D]chariot along,
We'll [G]roll, we'll roll the chariot along,
And we [D]won't drag on be[G]hind.

{section: Verse 2}
If the [G]Devil's in the way we will roll it over him,
If the Devil's in the way we will [D]roll it over him,
If the [G]Devil's in the way we will roll it over him,
And we [D]won't drag on be[G]hind.

{section: Verse 3}
The col[G]lection will help us to roll it along,
The collection will help us to [D]roll it along,
The col[G]lection will help us to roll it along,
And we [D]won't drag on be[G]hind.`,
    'Words and music: traditional (anonymous) revival chorus, sung by the Salvation Army and taken to sea as the shanty "Roll the Old Chariot". Text as in Carl Sandburg, The American Songbag, Harcourt, Brace, 1927, "Roll the Chariot". Complete text as printed. Source: https://archive.org/details/americansongbag029895mbp ; https://archive.org/download/americansongbag029895mbp/americansongbag029895mbp_djvu.txt',
  ],
  [
    "blow-ye-winds",
    "Blow, Ye Winds",
    "G",
    108,
    `{section: Verse 1}
'Tis [G]advertised in Boston, New [C]York and Buffa[G]lo,
Five hundred brave A[C]mericans, a-[D]whaling for to [G]go, singing

{section: Chorus}
[G]Blow, ye winds in the morning, And [C]blow, ye winds, high-[G]o!
Clear away your running gear, And [D]blow, ye winds, high-[G]o!

{section: Verse 2}
They [G]send you to New Bedford, that [C]famous whaling [G]port,
And give you to some [C]land-sharks to [D]board and fit you [G]out.

{section: Verse 3}
They [G]tell you of the clipper-ships a-[C]going in and [G]out,
And say you'll take five [C]hundred sperm be-[D]fore you're six months [G]out.

{section: Verse 4}
It's [G]now we're out to sea, my boys, the [C]wind comes on to [G]blow;
One half the watch is [C]sick on deck, the [D]other half be[G]low.

{section: Verse 5}
The [G]Skipper's on the quarter-deck a-[C]squinting at the [G]sails,
When up aloft the [C]lookout sights a [D]school of [G]whales.`,
    'Words and music: traditional American whaling song (anonymous), copied from an old logbook in the New Bedford Public Library. Text as in Joanna C. Colcord, Roll and Go: Songs of American Sailormen, Bobbs-Merrill, 1924, "Blow, Ye Winds". Verses 1, 2 (first couplet), 3, 4 and 9 of the printed text; the chorus follows each verse. Source: https://archive.org/details/rollgo0000joan ; https://archive.org/download/roll-and-go_202403/roll-and-go_djvu.txt',
  ],
  [
    "haul-on-the-bowline",
    "Haul on the Bowline",
    "G",
    112,
    `{section: Verse 1}
We'll [G]haul the bowlin' so [D]early in the [G]morning.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!

{section: Verse 2}
We'll [G]haul the bowlin' for [D]Kitty is my [G]darlin'.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!

{section: Verse 3}
We'll [G]haul the bowlin'; the [D]fore-to-gallant [G]bowlin'.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!

{section: Verse 4}
We'll [G]haul the bowlin', the [D]skipper is a [G]growlin'.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!

{section: Verse 5}
We'll [G]haul the bowlin', the [D]packet is a [G]rollin'.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!

{section: Verse 6}
We'll [G]haul the bowlin' so [D]early in the [G]morning.
We'll [G]haul the bowlin', the [D]bowlin' [G]haul!`,
    'Words and music: traditional fore-sheet shanty (anonymous); the last word, "haul", is shouted. Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 29 "We\'ll haul the bowlin\'". Complete text. Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774',
  ],
  [
    "bully-in-the-alley",
    "Bully in the Alley",
    "G",
    112,
    `{section: Verse 1}
[G]So help my bob I'm [C]bully in the [D]alley;
[Am]Way, ay, [D]bully in the [G]alley,
[G]So help my bob I'm [C]bully in the [D]alley;
[Am]Way, ay, [D]bully in the [G]alley.
[G]Bully down in our [D]alley; So
[G]help my bob I'm [C]bully in the [D]alley,
[Am]Way, ay, [D]bully in the [G]alley;
[C]Bully in Tinpot [D]alley;
[Am]Way, ay, [D]bully in the [G]alley.

{section: Verse 2}
[G]Have you seen our [D]Sally?
[Am]Way, ay, [D]bully in the [G]alley,
[G]Have you seen our [D]Sally?
[Am]Way, ay, [D]bully in the [G]alley.
[G]Bully down in our [D]alley; So
[G]help my bob I'm [C]bully in the [D]alley,
[Am]Way, ay, [D]bully in the [G]alley;
[C]Bully in Tinpot [D]alley;
[Am]Way, ay, [D]bully in the [G]alley.

{section: Verse 3}
[G]She's the girl in the [D]alley.
[Am]Way, ay, [D]bully in the [G]alley,
[G]She's the girl in the [D]alley.
[Am]Way, ay, [D]bully in the [G]alley.
[G]Bully down in our [D]alley; So
[G]help my bob I'm [C]bully in the [D]alley,
[Am]Way, ay, [D]bully in the [G]alley;
[C]Bully in Tinpot [D]alley;
[Am]Way, ay, [D]bully in the [G]alley.`,
    "Words and music: traditional shanty (anonymous), sung by John Short of Watchet. Text as in Cecil J. Sharp, English Folk-Chanteys, Simpkin, Marshall / Schott, London, 1914, no. 35. Complete text; Sharp's verses 2 and 3 are fitted to the opening solo lines. Source: https://archive.org/details/englishfolkchant00shar_0 (pp. 40–41) ; https://archive.org/download/english-folk-chanteys/English-Folk-Chanteys_djvu.txt",
  ],
  [
    "paddy-doyles-boots",
    "Paddy Doyle's Boots",
    "G",
    96,
    `{section: Verse 1}
To [G]my way-ay-ay-[C]ah,
We'll [G]pay Paddy [D]Doyle for his [G]boots.

{section: Verse 2}
To [G]my way-ay-ay-[C]ah,
We'll [G]all throw [D]dirt at the [G]cook.

{section: Verse 3}
To [G]my way-ay-ay-[C]ah,
We'll [G]all drink [D]brandy and [G]gin.

{section: Verse 4}
To [G]my way-ay-ay-[C]ah,
We'll [G]pay Paddy [D]Doyle for his [G]boots.`,
    "Words and music: traditional bunt shanty (anonymous), sung while tossing up the bunt of a sail. Text as in Richard Runciman Terry, The Shanty Book, Part I: Sailor Shanties, Curwen, London, 1921, no. 30. Complete text, with the main verse repeated at the end. Source: https://gutenberg.pglaf.org/2/0/7/7/20774/20774.txt ; https://www.gutenberg.org/ebooks/20774",
  ],
  [
    "the-mermaid",
    "The Mermaid",
    "G",
    112,
    `{section: Verse 1}
On [G]Friday night when we set sail,
And our [D]ship not far from [G]land,
We [G]there did espy a [C]fair [G]maid
With a [D]comb and a glass in her [G]hand.

{section: Chorus}
While the [G]raging seas did roar,
And the [C]stormy winds did [G]blow,
And we jolly sailor boys were up, up a[C]loft,
And the [G]land lubbers lying down be[D]low, below, be[G]low,
And the land lubbers lying [D]down be[G]low.

{section: Verse 2}
Then [G]spoke the captain of our gallant ship,
Who at [D]once did our peril [G]see,
"I have [G]married a wife into [C]fair London [G]town,
And this [D]night she a widow will [G]be."

{section: Verse 3}
Then [G]up spoke the little cabin boy,
And a [D]fair-haired boy was [G]he,
"I've a [G]father and mother in [C]fair Portsmouth [G]town,
And this [D]night they will weep for [G]me."

{section: Verse 4}
Then [G]three times round went our gallant ship,
And [D]three times round went [G]she;
And [G]three times round went our [C]gallant [G]ship,
Then she [D]sank to the bottom of the [G]sea.`,
    "Words and music: traditional English sea ballad (anonymous; Child 289). Text as in John Ord, The Bothy Songs and Ballads of Aberdeen, Banff & Moray, Angus and the Mearns, Alexander Gardner, Paisley, 1930. Complete text, with the chorus after each verse. Source: https://archive.org/details/bothysongsballad0000john_f8k7 ; https://archive.org/download/bothysongsballad0000john_f8k7/bothysongsballad0000john_f8k7_djvu.txt",
  ],
  [
    "bonnie-ship-the-diamond",
    "The Bonnie Ship the Diamond",
    "G",
    108,
    `{section: Verse 1}
The [G]Diamond is a ship, brave boys,
For [C]Davis Straits she's [D]bound,
And the [G]quay it is all garnished
With [C]pretty girls a[D]round.
[G]Captain Gibbons gives command
To [C]sail the oceans [D]high,
Where the [G]sun it never sets, brave boys,
Nor [D]darkness dims the [G]sky.

{section: Chorus}
So be [G]cheerful, my lads,
Let your [C]courage never [D]fail,
While the [G]bonnie ship the [C]Diamond
Goes a-[D]fishing for the [G]whale.

{section: Verse 2}
A[G]long the quay at Aberdeen
The [C]girlies they do [D]stand,
With their [G]mantles all around them,
And the [C]salt tears running [D]down.
Don't [G]weep my pretty, fair maids,
Though [C]you be left be[D]hind;
For the [G]rose will grow on Greenland's ice
Be[D]fore we change our [G]mind.

{section: Verse 3}
Oh, [G]joyful will be the days
When our [C]Greenland lads come [D]home;
For [G]they are men of honour,
Of [C]bravery and re[D]nown.
They [G]wear the trousers of the white,
The [C]jacket of the [D]blue;
And [G]when they come to Aberdeen
They'll [D]get sweethearts e[G]new.

{section: Verse 4}
Here's a [G]health unto the Hercules,
A[C]nother to the [D]Jane,
Here's a [G]health unto the Bon-Accord,
The [C]Diamond by her [D]lane;
Here's a [G]health unto the Bon Accord,
The [C]Diamond and her [D]crew;
Here's a [G]health unto each bonnie lass
That's [D]got a heart so [G]true.`,
    "Words and music: traditional Scottish whaling song (anonymous), about the Aberdeen whaler Diamond in the Davis Strait fishery. Text as in John Ord, The Bothy Songs and Ballads of Aberdeen, Banff & Moray, Angus and the Mearns, Alexander Gardner, Paisley, 1930. Verses 1, 2, 3 and 5. Source: https://archive.org/details/bothysongsballad0000john_f8k7 ; https://archive.org/download/bothysongsballad0000john_f8k7/bothysongsballad0000john_f8k7_djvu.txt",
  ],
  [
    "angels-heard-high",
    "Angels We Have Heard on High",
    "G",
    96,
    `{section: Verse 1}
[G]Angels we have [D]heard on [G]high,
[G]Sweetly singing [D]o'er our [G]plains,
[G]And the mountains [D]in re[G]ply
[G]Echoing [D]their joyous [G]strains.

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D]o.
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D7]o[G].

{section: Verse 2}
[G]Shepherds, why this [D]jubi[G]lee?
[G]Why your rapturous [D]strain pro[G]long?
[G]What the gladsome [D]tidings [G]be
[G]Which inspire your [D]heavenly [G]song?

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D]o.
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D7]o[G].

{section: Verse 3}
[G]Come to Bethle[D]hem, and [G]see
[G]Him whose birth the [D]angels [G]sing;
[G]Come, adore on [D]bended [G]knee
[G]Christ the Lord, the [D]new-born [G]King.

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D]o.
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[C]o-[Am]o-[D]ria
[G]In ex[C]cel[D]sis [G]De[D7]o[G].`,
    "Words: traditional French carol Les anges dans nos campagnes (18th century); English version attributed to Bishop James Chadwick (1813–1882), first printed in Crown of Jesus Music, 1862. Music: Gloria, traditional French carol melody. Text as in The Standard Catholic Hymnal (complete edition), ed. James A. Reilly, Boston, 1921, No. 20 (with verses 2 and 3 cross-checked against Carols Old and Carols New, ed. Charles L. Hutchins, 1916, No. 181). Verses 1–3 with refrain; the Gloria melisma is written with syllable breaks for chord placement. Source: https://archive.org/download/standcath1921reil/standcath1921reil_djvu.txt ; https://archive.org/download/carolsoldcarolsn00huth/carolsoldcarolsn00huth_djvu.txt",
  ],
  [
    "midnight-clear",
    "It Came Upon the Midnight Clear",
    "C",
    84,
    `{section: Verse 1}
It [C]came upon the [F]midnight [C]clear,
That glorious [D7]song of [G]old,
From [C]Angels bending [F]near the [C]earth
To touch their [G7]harps of [C]gold:
'[Em]Peace on the earth, good-[Am]will to men,
From [D7]heaven's all-gracious [G]King!'[G7]
The [C]world in solemn [F]stillness [C]lay
To hear the [G7]Angels [C]sing.

{section: Verse 2}
Still [C]through the cloven [F]skies they [C]come,
With peaceful [D7]wings un[G]furled;
And [C]still their heavenly [F]music [C]floats
O'er all the [G7]weary [C]world;
A[Em]bove its sad and [Am]lowly plains
They [D7]bend on hovering [G]wing;[G7]
And [C]ever o'er its [F]Babel [C]sounds
The blessed [G7]Angels [C]sing.

{section: Verse 3}
For [C]lo! the days are [F]hastening [C]on,
By prophet-[D7]bards fore[G]told,
When, [C]with the ever-[F]circling [C]years,
Comes round the [G7]age of [C]gold;
When [Em]peace shall over [Am]all the earth
Its [D7]ancient splendours [G]fling,[G7]
And [C]the whole world send [F]back the [C]song
Which now the [G7]Angels [C]sing.`,
    "Words: Edmund Hamilton Sears (1810–1876), first published in the Christian Register, Boston, 1849. Music: Carol, Richard Storrs Willis (1819–1900), 1850 (The English Hymnal sets it to Noel, adapted by Arthur Sullivan). Text as in The English Hymnal, Oxford University Press, 1906, No. 26. Verses 1, 2 and 5 of five. Source: https://archive.org/download/englishhymnalwit00unse/englishhymnalwit00unse_djvu.txt",
  ],
  [
    "o-holy-night",
    "O Holy Night",
    "C",
    66,
    `{section: Verse 1}
[C]O holy night! the [F]stars are brightly [C]shining,
It is the night of the [G7]dear Saviour's [C]birth;
[C]Long lay the world in [F]sin and error [C]pining,
Till He ap[Em]peared and the [B7]soul felt its [Em]worth.
A [G7]thrill of hope, the [C]weary world re[G7]joices,
For yonder [G7]breaks a new and glorious [C]morn!

{section: Chorus}
[Am]Fall on your [Em]knees, O [Dm]hear the angel [Am]voices!
[C]O [G]night di[D7]vine, O [G]night when Christ was [G7]born!
[C]O [G7]night, O [C]night [F]di[C]vine[G7]![C]

{section: Verse 2}
[C]Led by the light of [F]faith serenely [C]beaming,
With glowing hearts by His [G7]cradle we [C]stand;
[C]So led by light of a [F]star sweetly [C]gleaming,
Here came the [Em]wise men from the [B7]Orient [Em]land.
The [G7]King of kings lay [C]thus in lowly [G7]manger,
In all our [G7]trials born to be our [C]friend;

{section: Chorus}
[Am]He knows our [Em]need, He [Dm]guardeth us from [Am]danger;
[C]Behold your [G]King! be[D7]fore the [G]Lowly [G7]bend!
[C]Behold your [G7]King, be[C]fore [F]Him [C]bend[G7]![C]`,
    'Words: Placide Cappeau (1808–1877), Minuit, chrétiens, 1843; English translation by John Sullivan Dwight (1813–1893), 1855. Music: Adolphe Adam (1803–1856), Cantique de Noël, 1847. Text as in Carols Old and Carols New, ed. Charles L. Hutchins, Boston, 1916, No. 741 ("Words by J. S. Dwight"), which prints two verses. Both verses with their choruses. Source: https://archive.org/download/carolsoldcarolsn00huth/carolsoldcarolsn00huth_djvu.txt',
  ],
  [
    "good-christian-men",
    "Good Christian Men, Rejoice",
    "G",
    104,
    `{section: Verse 1}
[G]Good Christian men, re[D]joice
With [G]heart, and soul, and [D]voice;
[G]Give ye heed to [C]what we [G]say:
[D]News! [G]News!
[G]Jesus Christ is [C]born to-[G]day:
[G]Ox and ass be[D]fore Him [G]bow,
And [Em]He is in the [D]manger [G]now.
[C]Christ is [G]born to-[D]day! [C]Christ is [D]born to-[G]day!

{section: Verse 2}
[G]Good Christian men, re[D]joice
With [G]heart, and soul, and [D]voice;
[G]Now ye hear of [C]endless [G]bliss:
[D]Joy! [G]Joy!
[G]Jesus Christ was [C]born for [G]this!
[G]He hath oped the [D]heav'nly [G]door,
And [Em]man is blessed [D]ever[G]more.
[C]Christ was [G]born for [D]this! [C]Christ was [D]born for [G]this!

{section: Verse 3}
[G]Good Christian men, re[D]joice
With [G]heart, and soul, and [D]voice:
[G]Now ye need not [C]fear the [G]grave:
[D]Peace! [G]Peace!
[G]Jesus Christ was [C]born to [G]save!
[G]Calls you one and [D]calls you [G]all,
To [Em]gain His ever[D]lasting [G]hall:
[C]Christ was [G]born to [D]save! [C]Christ was [D]born to [G]save!`,
    "Words: John Mason Neale (1818–1866), 1853, after the medieval macaronic carol In dulci jubilo. Music: In dulci jubilo, 14th-century German melody. Text as in Christmas Carols New and Old, ed. Henry Ramsden Bramley and John Stainer, Novello, London (c. 1880 printing), No. 8. All three verses; the printed closing line is sung twice to fill the tune. Source: https://archive.org/download/christmascarolsn00lond/christmascarolsn00lond_djvu.txt",
  ],
  [
    "three-ships",
    "I Saw Three Ships",
    "G",
    116,
    `{section: Verse 1}
[G]I saw three ships come [D]sailing in,
On [G]Christmas day, on [D]Christmas day;
[G]I saw three ships come [C]sailing in,
On [G]Christmas day [D7]in the [G]morning.

{section: Verse 2}
[G]And what was in those [D]ships all three,
On [G]Christmas day, on [D]Christmas day?
[G]And what was in those [C]ships all three,
On [G]Christmas day [D7]in the [G]morning?

{section: Verse 3}
[G]The Virgin Mary and [D]Christ were there,
On [G]Christmas day, on [D]Christmas day;
[G]The Virgin Mary and [C]Christ were there,
On [G]Christmas day [D7]in the [G]morning.

{section: Verse 4}
[G]Pray, whither sailed those [D]ships all three,
On [G]Christmas day, on [D]Christmas day;
[G]Pray, whither sailed those [C]ships all three,
On [G]Christmas day [D7]in the [G]morning?

{section: Verse 5}
[G]O they sailed into [D]Bethlehem,
On [G]Christmas day, on [D]Christmas day;
[G]O they sailed into [C]Bethlehem,
On [G]Christmas day [D7]in the [G]morning.

{section: Verse 6}
[G]Then let us all re[D]joice amain,
On [G]Christmas day, on [D]Christmas day;
[G]Then let us all re[C]joice amain,
On [G]Christmas day [D7]in the [G]morning.`,
    "Words and music: traditional English carol (anonymous), printed in William Sandys, Christmas Carols Ancient and Modern, 1833. Text as in Christmas Carols New and Old, ed. Henry Ramsden Bramley and John Stainer, Novello, London (19th-century printing). Verses 1–5 and 9 of nine. Source: https://archive.org/download/christ00bram/christ00bram_djvu.txt",
  ],
  [
    "holly-ivy",
    "The Holly and the Ivy",
    "G",
    100,
    `{section: Verse 1}
[G]The holly and the ivy,
Now [D]both are full well [G]grown,
Of [G]all the trees that [C]are in the [G]wood,
The [Em]holly [D7]bears the [G]crown.

{section: Chorus}
O the [G]rising of the sun,
The [D]running of the [G]deer,
The [G]playing of the [C]merry [G]organ,
[Em]Sweet singing [D7]in the [G]quire.

{section: Verse 2}
[G]The holly bears a blossom,
As [D]white as lily-[G]flower;
And [G]Mary bore sweet [C]Jesus [G]Christ,
To [Em]be our [D7]sweet Sa[G]viour.

{section: Chorus}
O the [G]rising of the sun,
The [D]running of the [G]deer,
The [G]playing of the [C]merry [G]organ,
[Em]Sweet singing [D7]in the [G]quire.

{section: Verse 3}
[G]The holly bears a berry,
As [D]red as any [G]blood;
And [G]Mary bore sweet [C]Jesus [G]Christ,
To [Em]do poor [D7]sinners [G]good.

{section: Chorus}
O the [G]rising of the sun,
The [D]running of the [G]deer,
The [G]playing of the [C]merry [G]organ,
[Em]Sweet singing [D7]in the [G]quire.

{section: Verse 4}
[G]The holly bears a prickle,
As [D]sharp as any [G]thorn;
And [G]Mary bore sweet [C]Jesus [G]Christ,
On [Em]Christmas [D7]Day in the [G]morn.

{section: Chorus}
O the [G]rising of the sun,
The [D]running of the [G]deer,
The [G]playing of the [C]merry [G]organ,
[Em]Sweet singing [D7]in the [G]quire.`,
    "Words: traditional English carol (anonymous), from a broadside of c. 1710. Music: traditional English air (the tune usually sung today was collected by Cecil Sharp at Chipping Campden and published 1911). Text as in Christmas Carols New and Old, ed. Henry Ramsden Bramley and John Stainer, Novello, London (c. 1880 printing), No. 23. Verses 1–4 of six (verse 6 repeats verse 1) with chorus. Source: https://archive.org/download/christmascarolsn00lond/christmascarolsn00lond_djvu.txt",
  ],
  [
    "up-on-housetop",
    "Up on the Housetop",
    "G",
    112,
    `{section: Verse 1}
[G]Upon the house, no delay, no pause
[C]Clatter the steeds of [G]Santa Claus;
[G]Down thro' the chimney with [Em]loads of toys
[A7]Ho for the little ones, [D7]Christmas joys.

{section: Chorus}
[C]O! O! O! [G]Who wouldn't go?
[D7]O! O! O! [G]Who wouldn't go?
[G]Upon the house-top, [C]click! click! click!
[G]Down thro' the chimney with [D7]good St. [G]Nick.

{section: Verse 2}
[G]Look in the stockings of [G]Little Will,
[C]Ha! Is it not a "[G]glorious bill?"
[G]Hammer and gimlet and [Em]lots of tacks,
[A7]Whistle and whirligig, [D7]whip that cracks.

{section: Chorus}
[C]O! O! O! [G]Who wouldn't go?
[D7]O! O! O! [G]Who wouldn't go?
[G]Upon the house-top, [C]click! click! click!
[G]Down thro' the chimney with [D7]good St. [G]Nick.

{section: Verse 3}
[G]Snow-white stocking of [G]little Nell,
[C]Oh pretty Santa [G]cram it well;
[G]Leave her a dolly that [Em]laughs and cries,
[A7]One that can open and [D7]shut its eyes.

{section: Chorus}
[C]O! O! O! [G]Who wouldn't go?
[D7]O! O! O! [G]Who wouldn't go?
[G]Upon the house-top, [C]click! click! click!
[G]Down thro' the chimney with [D7]good St. [G]Nick.

{section: Verse 4}
[G]Rover come here, are you [G]all alone,
[C]Haven't they tossed you an [G]extra bone?
[G]Here's one to gladden your [Em]honest jaws,
[A7]Now wag a "thank'ee" to [D7]Santa Claus.

{section: Chorus}
[C]O! O! O! [G]Who wouldn't go?
[D7]O! O! O! [G]Who wouldn't go?
[G]Upon the house-top, [C]click! click! click!
[G]Down thro' the chimney with [D7]good St. [G]Nick.`,
    'Words and music: Benjamin Russell Hanby (1833–1867), written 1864; first published as "Santa Claus" in Our Song Birds, Root & Cady, Chicago, 1866, and in Chapel Gems for Sunday Schools, Root & Cady, 1866, pp. 108–109. Text as in the 1866 printing, transcribed with page scans at the source below (later editions open "Up on the housetop"). Verses 1, 2, 3 and 6 of six (Hanby\'s own four; verses 4–5 were added by "Paulina") with chorus. Source: http://www.hymnsandcarolsofchristmas.com/Hymns_and_Carols/up_on_the_housetop.htm ; https://www.whatsoproudlywehail.org/wp-content/uploads/2016/12/Up-on-the-Housetop-Benjamin-Hanby.pdf',
  ],
  [
    "jolly-st-nicholas",
    "Jolly Old Saint Nicholas",
    "G",
    100,
    `{section: Verse 1}
[G]Jolly old Saint [D]Nicholas,
[Em]Lean your ear this [B7]way!
[C]Don't you tell a [G]single soul
[A7]What I'm going to [D7]say:
[G]Christmas eve is [D]coming soon;
[Em]Now, you dear old [B7]man,
[C]Whisper what you'll [G]bring to me;
[D7]Tell me, if you [G]can.

{section: Verse 2}
[G]When the clock is [D]striking twelve,
[Em]When I'm fast a[B7]sleep,
[C]Down the chimney, [G]broad and black,
[A7]With your pack you'll [D7]creep;
[G]All the stockings [D]you will see,
[Em]Hanging in a [B7]row,
[C]Mine will be the [G]shortest one:
[D7]You'll be sure to [G]know.

{section: Verse 3}
[G]Johnny wants a [D]pair of skates,
[Em]Susy wants a [B7]dolly,
[C]Nelly wants a [G]story-book:
[A7]She thinks dolls are [D7]folly.
[G]As for me, my [D]little brain
[Em]Never was the [B7]wisest;
[C]Choose for me, old [G]Santa Claus,
[D7]What you think is [G]nicest.`,
    "Words: anonymous American (often attributed to Emily Huntington Miller, 1833–1913), 1865. Music: James Ramsey Murray (1841–1905). Text as in James R. Murray, School Chimes: A New School Music Book, S. Brainard's Sons, Cleveland, 1874, No. 43. All three verses. Source: https://archive.org/download/schoolchimesnews00murr/schoolchimesnews00murr_djvu.txt",
  ],
  [
    "coventry-carol",
    "Coventry Carol",
    "Am",
    72,
    `{section: Refrain}
[Am]Lullay, Thou [G]little [Am]tiny [E]Child,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay:
[Am]Lullay, Thou [G]little [Am]tiny [E]Child,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay.

{section: Verse 1}
[Am]O sisters too, [G]how may we [Am]do,
[Am]For to pre[Dm]serve this [E]day,
[Am]This poor Youngling [G]for whom we [Am]sing,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay?

{section: Verse 2}
[Am]Herod the king, [G]in his [Am]raging,
[Am]Charged he [Dm]hath this [E]day
[Am]His men of might, [G]in his own [Am]sight,
[Am]All [Dm]children [Am]young to [E]slay.[A]

{section: Verse 3}
[Am]Then woe is me, [G]poor Child, for [Am]Thee,
[Am]And ever [Dm]mourn and [E]say,
[Am]For Thy parting [G]nor say nor [Am]sing,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay.

{section: Refrain}
[Am]Lullay, Thou [G]little [Am]tiny [E]Child,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay:
[Am]Lullay, Thou [G]little [Am]tiny [E]Child,
[Am]By, [Dm]by, [Am]lully, [E]lul[A]lay.`,
    'Words and music: anonymous, from the Pageant of the Shearmen and Tailors, one of the Coventry mystery plays (16th century; earliest surviving text 1534). Text as in Christmas Carols New and Old, ed. Henry Ramsden Bramley and John Stainer, Novello, London (19th-century printing), "The Coventry Carol". Refrain and all three verses (the OCR\'s "fight" read as the long-s "sight"). Source: https://archive.org/download/christ00bram/christ00bram_djvu.txt',
  ],
  [
    "bleak-midwinter",
    "In the Bleak Midwinter",
    "G",
    72,
    `{section: Verse 1}
[G]In the bleak mid-[Em]winter
[C]Frosty wind made [D]moan,
[G]Earth stood hard as [Em]iron,
[Am]Water [D7]like a [G]stone;
[Em]Snow had fallen, [Bm]snow on snow,
[C]Snow on [D]snow,
[G]In the bleak mid-[Em]winter,
[Am]Long [D7]a[G]go.

{section: Verse 2}
[G]Our God, heaven [Em]cannot hold him
[C]Nor earth sus[D]tain;
[G]Heaven and earth shall [Em]flee away
[Am]When he [D7]comes to [G]reign:
[Em]In the bleak mid-[Bm]winter
[C]A stable-place suf[D]ficed
[G]The Lord God Al[Em]mighty
[Am]Je[D7]sus [G]Christ.

{section: Verse 3}
[G]Enough for him, whom [Em]Cherubim
[C]Worship night and [D]day,
[G]A breastful of [Em]milk,
[Am]And a [D7]mangerful of [G]hay;
[Em]Enough for him, whom [Bm]Angels
[C]Fall down be[D]fore,
[G]The ox and ass and [Em]camel
[Am]Which [D7]a[G]dore.

{section: Verse 4}
[G]What can I [Em]give him,
[C]Poor as I [D]am?
[G]If I were a [Em]shepherd
[Am]I would [D7]bring a [G]lamb;
[Em]If I were a [Bm]wise man
[C]I would do my [D]part;
[G]Yet what I can I [Em]give him,
[Am]Give [D7]my [G]heart.`,
    "Words: Christina Georgina Rossetti (1830–1894), written c. 1872 (Scribner's Monthly, January 1872). Music: Cranham, Gustav Holst (1874–1934), composed for and first published in The English Hymnal, Oxford University Press, 1906. Text as in The English Hymnal, 1906, No. 25. Verses 1, 2, 3 and 5 of five. Source: https://archive.org/download/englishhymnalwit00unse/englishhymnalwit00unse_djvu.txt",
  ],
  [
    "wassailing",
    "Here We Come A-wassailing",
    "G",
    112,
    `{section: Verse 1}
[G]Here we come a-[C]wassailing
A[G]mong the leaves so [D]green,
[G]Here we come a-[C]wandering,
So [G]fair [D]to be [G]seen.

{section: Chorus}
[C]Love and [G]joy come to you,
And to [C]you your [D]wassail [G]too,
And God [C]bless you, and [G]send you
A [Em]happy new [D]year,
And God [C]send you a [D7]happy new [G]year.

{section: Verse 2}
[G]We are not daily [C]beggars
That [G]beg from door to [D]door,
But [G]we are neighbours' [C]children
Whom [G]you have [D]seen be[G]fore.

{section: Chorus}
[C]Love and [G]joy come to you,
And to [C]you your [D]wassail [G]too,
And God [C]bless you, and [G]send you
A [Em]happy new [D]year,
And God [C]send you a [D7]happy new [G]year.

{section: Verse 3}
[G]Good Master and good [C]Mistress,
As [G]you sit by the [D]fire,
Pray [G]think of us poor [C]children
Who are [G]wandering [D]in the [G]mire.

{section: Chorus}
[C]Love and [G]joy come to you,
And to [C]you your [D]wassail [G]too,
And God [C]bless you, and [G]send you
A [Em]happy new [D]year,
And God [C]send you a [D7]happy new [G]year.

{section: Verse 4}
[G]God bless the master [C]of this house,
Like[G]wise the mistress [D]too;
And [G]all the little [C]children
That [G]round the [D]table [G]go.

{section: Chorus}
[C]Love and [G]joy come to you,
And to [C]you your [D]wassail [G]too,
And God [C]bless you, and [G]send you
A [Em]happy new [D]year,
And God [C]send you a [D7]happy new [G]year.`,
    'Words and music: traditional English (Yorkshire) wassail song (anonymous). Text as in Christmas Carols New and Old, ed. Henry Ramsden Bramley and John Stainer, Novello, London (19th-century printing), No. 37, "The Wassail Song" (opening verse cross-checked against Carols Old and Carols New, ed. Charles L. Hutchins, 1916, No. 670). Verses 1, 3, 4 and 8 of eight with chorus. Source: https://archive.org/download/christ00bram/christ00bram_djvu.txt ; https://archive.org/download/carolsoldcarolsn00huth/carolsoldcarolsn00huth_djvu.txt',
  ],
  [
    "o-come-emmanuel",
    "O Come, O Come, Emmanuel",
    "Em",
    76,
    `{section: Verse 1}
[Em]O come, O [Am]come, Emman[Em]uel,
And [G]ransom [D]captive [Em]Israel;
That [Em]mourns in [Am]lonely [Em]exile here,
Un[D]til the [Em]Son of [D]God ap[Em]pear.

{section: Refrain}
[G]Rejoice! Re[D]joice! Em[Em]man[Bm]uel
Shall [C]come to [Am]thee, O [D]Is[Em]rael!

{section: Verse 2}
[Em]O come, Thou [Am]Day-Spring, [Em]come and cheer
Our [G]spirits [D]by Thine [Em]Advent here;
Dis[Em]perse the [Am]gloomy [Em]clouds of night,
And [D]death's dark [Em]shadows [D]put to [Em]flight.

{section: Refrain}
[G]Rejoice! Re[D]joice! Em[Em]man[Bm]uel
Shall [C]come to [Am]thee, O [D]Is[Em]rael!

{section: Verse 3}
[Em]O come, Thou [Am]Key of [Em]David, come
And [G]open [D]wide our [Em]heavenly home;
Make [Em]safe the [Am]way that [Em]leads on high,
And [D]close the [Em]path to [D]mise[Em]ry.

{section: Refrain}
[G]Rejoice! Re[D]joice! Em[Em]man[Bm]uel
Shall [C]come to [Am]thee, O [D]Is[Em]rael!`,
    "Words: Latin antiphons Veni, veni, Emmanuel (12th-century, versified c. 1710); English translation by John Mason Neale (1818–1866), 1851, altered for Hymns Ancient and Modern, 1861. Music: Veni Emmanuel, from a 15th-century French processional, adapted by Thomas Helmore, 1856. Text as in Hymns Ancient and Modern, Novello, London, 1866 printing, Hymn 36. Verses 1, 3 and 4 of five with refrain. Source: https://archive.org/download/hymnsancientmode00chur/hymnsancientmode00chur_djvu.txt",
  ],
  [
    "royal-davids-city",
    "Once in Royal David's City",
    "G",
    80,
    `{section: Verse 1}
[G]Once in royal [D]David's [G]city
Stood a [C]lowly [G]cattle [D]shed,
[G]Where a mother [D]laid her [G]Baby
In a [C]manger [G]for [D7]His [G]bed:
[C]Mary [G]was that [D]mother [G]mild,
[Em]Jesus [Am]Christ her [D7]little [G]Child.

{section: Verse 2}
[G]He came down to [D]earth from [G]heaven,
Who is [C]God and [G]Lord of [D]all;
[G]And His shelter [D]was a [G]stable,
And His [C]cradle [G]was [D7]a [G]stall:
[C]With the [G]poor, and [D]mean, and [G]lowly,
[Em]Lived on [Am]earth our [D7]Saviour [G]holy.

{section: Verse 3}
[G]Not in that poor [D]lowly [G]stable,
With the [C]oxen [G]standing [D]by,
[G]We shall see Him; [D]but in [G]heaven,
Set at [C]God's right [G]hand [D7]on [G]high;
[C]When like [G]stars His [D]children [G]crown'd,
[Em]All in [Am]white shall [D7]wait a[G]round.`,
    "Words: Cecil Frances Alexander (1818–1895), Hymns for Little Children, 1848. Music: Irby, Henry John Gauntlett (1805–1876), 1849. Text as in Carols Old and Carols New, ed. Charles L. Hutchins, Boston, 1916, No. 576 (cross-checked against The English Hymnal, 1906, No. 605). Verses 1, 2 and 6 of six. Source: https://archive.org/download/carolsoldcarolsn00huth/carolsoldcarolsn00huth_djvu.txt ; https://archive.org/download/englishhymnalwit00unse/englishhymnalwit00unse_djvu.txt",
  ],
  [
    "angels-realms-glory",
    "Angels, from the Realms of Glory",
    "G",
    100,
    `{section: Verse 1}
[G]Angels, from the [C]realms of [G]glory,
[G]Wing your flight o'er [D]all the [G]earth;
[G]Ye who sang cre[C]ation's [G]story,
[Em]Now proclaim Mes[A7]siah's [D]birth:

{section: Refrain}
[G]Come and [C]worship,
[D]Come and [G]worship,
[C]Worship [G]Christ, the [D7]new-born [G]King.

{section: Verse 2}
[G]Shepherds, in the [C]fields a[G]biding,
[G]Watching o'er your [D]flocks by [G]night,
[G]God with man is [C]now re[G]siding,
[Em]Yonder shines the [A7]infant [D]light;

{section: Refrain}
[G]Come and [C]worship,
[D]Come and [G]worship,
[C]Worship [G]Christ, the [D7]new-born [G]King.

{section: Verse 3}
[G]Sages, leave your [C]contem[G]plations,
[G]Brighter visions [D]beam a[G]far;
[G]Seek the great De[C]sire of [G]nations,
[Em]Ye have seen his [A7]natal [D]star:

{section: Refrain}
[G]Come and [C]worship,
[D]Come and [G]worship,
[C]Worship [G]Christ, the [D7]new-born [G]King.`,
    "Words: James Montgomery (1771–1854), first printed in the Sheffield Iris, 24 December 1816. Music: Regent Square, Henry Thomas Smart (1813–1879), 1867. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920. Verses 1–3 with refrain. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Angels,_from_the_Realms_of_Glory",
  ],
  [
    "heard-bells-christmas",
    "I Heard the Bells on Christmas Day",
    "C",
    92,
    `{section: Verse 1}
[C]I heard the bells on [F]Christmas [C]day
Their old fa[G]miliar carols [C]play,[G]
And [C]wild and [F]sweet the [C]words re[Am]peat
Of [Dm]peace on [G7]earth, good-will to [C]men.

{section: Verse 2}
[C]I thought how, as the [F]day had [C]come,
The belfries [G]of all Christen[C]dom[G]
Had [C]rolled a[F]long the [C]unbroken [Am]song
Of [Dm]peace on [G7]earth, good-will to [C]men.

{section: Verse 3}
[C]And in despair I [F]bowed my [C]head:
'There is no [G]peace on earth,' I [C]said,[G]
'For [C]hate is [F]strong, and [C]mocks the [Am]song
Of [Dm]peace on [G7]earth, good-will to [C]men.'

{section: Verse 4}
[C]Then pealed the bells more [F]loud and [C]deep:
'God is not [G]dead, nor doth he [C]sleep;[G]
The [C]wrong shall [F]fail, the [C]right pre[Am]vail,
With [Dm]peace on [G7]earth, good-will to [C]men:'

{section: Verse 5}
[C]Till, ringing, singing [F]on its [C]way,
The world re[G]volved from night to [C]day,[G]
A [C]voice, a [F]chime, a [C]chant sub[Am]lime,
Of [Dm]peace on [G7]earth, good-will to [C]men!`,
    'Words: Henry Wadsworth Longfellow (1807–1882), "Christmas Bells", written 25 December 1863, first published in Our Young Folks, February 1865. Music: Waltham, John Baptiste Calkin (1827–1905), 1872. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920, set to Waltham (stanzas 1, 2, 6, 7 and 3 of Longfellow\'s seven, as printed in Flower-de-Luce, 1867). All five hymnal verses. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/I_Heard_the_Bells_on_Christmas_Day ; https://en.wikisource.org/wiki/Christmas_Bells_(Flower-de-Luce)',
  ],
  [
    "twelve-days",
    "The Twelve Days of Christmas",
    "G",
    112,
    `{section: First day}
The [G]first day of Christmas,
My true love sent to [D]me
A [C]partridge [D7]in a pear [G]tree.

{section: Second day}
The [G]second day of Christmas,
My true love sent to [D]me
[G]Two turtle doves, and
A [C]partridge [D7]in a pear [G]tree.

{section: Twelfth day}
The [G]twelfth day of Christmas
My true love sent to [D]me
[G]Twelve lords a leaping,
[D]Eleven ladies dancing,
[G]Ten pipers piping,
[D]Nine drummers drumming,
[G]Eight maids a milking,
[D]Seven swans a swimming,
[G]Six geese a laying,
[D]Five gold [G]rings,
[D]Four colley birds,
[G]Three French [C]hens,
[G]Two turtle doves, and
A [C]partridge [D7]in a pear [G]tree.`,
    'Words: traditional English cumulative song (anonymous), first printed in Mirth without Mischief, London, c. 1780. Music: traditional, in the familiar 1909 arrangement by Frederic Austin (1872–1952). Text as in the chapbook The Twelve Days of Christmas, printed by Angus, Newcastle upon Tyne, c. 1825 (with its order of lords, ladies, pipers and drummers, and "colley birds"). First, second and twelfth days in full; the days between follow the same pattern. Source: https://en.wikisource.org/wiki/The_Twelve_Days_of_Christmas_(1825)',
  ],
  [
    "over-the-river",
    "Over the River and Through the Wood",
    "G",
    112,
    `{section: Verse 1}
[G]Over the river, and through the wood,
To [D]grandfather's house we [G]go;
The [G]horse knows the way to [C]carry the sleigh
Through the [G]white and [D7]drifted [G]snow.
[G]Over the river, and through the wood,
Oh, [D]how the wind does [G]blow!
It [G]stings the toes and [C]bites the nose,
As [G]over the [D7]ground we [G]go.

{section: Verse 2}
[G]Over the river, and through the wood,
To [D]grandfather's house a[G]way!
We [G]would not stop for [C]doll or top,
For 't [G]is Thanks[D7]giving [G]day.
[G]Over the river, and through the wood,
Trot [D]fast, my dapple [G]grey!
Spring [G]over the ground, like a [C]hunting hound,
For 't [G]is Thanks[D7]giving [G]day!

{section: Verse 3}
[G]Over the river, and through the wood,
When [D]grandmother sees us [G]come,
She will [G]say, Oh dear, the [C]children are here,
Bring a [G]pie for [D7]every [G]one.
[G]Over the river, and through the wood,
Now [D]grandmother's cap I [G]spy!
Hur[G]ra for the fun! Is the [C]pudding done?
Hur[G]ra for the [D7]pumpkin [G]pie!`,
    "Words: Lydia Maria Child (1802–1880), \"The New-England Boy's Song about Thanksgiving Day\", Flowers for Children, vol. 2, 1844. Music: traditional American melody (anonymous, 19th century). Text as in Flowers for Children, C. S. Francis, New York, 1854 edition; Child's short lines are joined in pairs to fit the tune. Stanzas 1, 3, 2, 7, 11 and 12 of twelve, two per verse. Source: https://archive.org/download/flowersforchildr00chil/flowersforchildr00chil_djvu.txt ; https://en.wikisource.org/wiki/Over_the_River_and_Through_the_Wood",
  ],
  [
    "ding-dong-merrily",
    "Ding Dong Merrily on High",
    "G",
    120,
    `{section: Verse 1}
[G]Ding dong! merrily on [D]high
[G]In heav'n the bells are [D]ringing:
[G]Ding, dong! verily the [D]sky
[G]Is riv'n with [C]angel [D]singing.

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!

{section: Verse 2}
[G]E'en so here below, be[D]low,
[G]Let steeple bells be [D]swungen,
[G]And i-o, i-o, i-[D]o,
[G]By priest and [C]people [D]sungen.

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!

{section: Verse 3}
[G]Pray ye dutifully [D]prime
[G]Your matin chime, ye [D]ringers;
[G]May ye beautifully [D]rime
[G]Your evetime [C]song, ye [D]singers.

{section: Refrain}
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!
[G]Glo-[Em]o-[Am]o-[D]o-[G]o-[Em]o-[Am]o-[D]o-[G]ria,
[C]Ho[D]san[G]na in ex[D]cel[G]sis!`,
    "Words: George Ratcliffe Woodward (1848–1934). Music: Branle de l'Official, from Thoinot Arbeau, Orchésographie, 1589, harmonised by Charles Wood (1866–1926). Text as in Charles Wood and G. R. Woodward, The Cambridge Carol-Book: Being Fifty-Two Songs for Christmas, Easter, and Other Seasons, SPCK, London, 1924, No. 8 (transcribed with page scans at the source). All three verses with refrain; the Gloria melisma is written with syllable breaks for chord placement, and the refrain is sung twice. Source: http://www.hymnsandcarolsofchristmas.com/Hymns_and_Carols/ding_dong_merrily_on_high.htm",
  ],
  [
    "while-shepherds",
    "While Shepherds Watched Their Flocks",
    "G",
    92,
    `{section: Verse 1}
[G]While shepherds [C]watched their [G]flocks by [D]night,
[G]All seated [Am]on the [D]ground,
The [G]Angel [C]of the [G]Lord came [D]down,
And [G]glory [D7]shone a[G]round.

{section: Verse 2}
'[G]Fear not,' said [C]he (for [G]mighty [D]dread
[G]Had seized their [Am]troubled [D]mind);
'Glad [G]tidings [C]of great [G]joy I [D]bring
To [G]you and [D7]all man[G]kind.

{section: Verse 3}
'To [G]you in [C]David's [G]town this [D]day
[G]Is born of [Am]David's [D]line
A [G]Saviour, [C]who is [G]Christ the [D]Lord;
And [G]this shall [D7]be the [G]sign:

{section: Verse 4}
'The [G]heavenly [C]Babe you [G]there shall [D]find
[G]To human [Am]view dis[D]played,
All [G]meanly [C]wrapped in [G]swathing [D]bands,
And [G]in a [D7]manger [G]laid.'

{section: Verse 5}
Thus [G]spake the [C]Seraph; [G]and forth[D]with
Ap[G]peared a [Am]shining [D]throng
Of [G]Angels [C]praising [G]God, who [D]thus
Ad[G]dressed their [D7]joyful [G]song:

{section: Verse 6}
'All [G]glory [C]be to [G]God on [D]high,
And [G]on the [Am]earth be [D]peace;
Good-[G]will hence[C]forth from [G]heaven to [D]men
Be[G]gin and [D7]never [G]cease.'`,
    "Words: Nahum Tate (1652–1715), Supplement to the New Version of the Psalms, 1700. Music: Winchester Old, from Thomas Este's Whole Booke of Psalmes, 1592. Text as in The English Hymnal, Oxford University Press, 1906, No. 30. All six verses. Source: https://archive.org/download/englishhymnalwit00unse/englishhymnalwit00unse_djvu.txt",
  ],
  [
    "old-dog-tray",
    "Old Dog Tray",
    "G",
    90,
    `{section: Verse 1}
[G]The morn of life is past,
And [C]evening comes at [G]last;
It brings me a dream of a [D]once happy [G]day,
Of merry forms I've seen
Up[C]on the village [G]green,
Sporting with [D7]my old dog [G]Tray.

{section: Chorus}
[G]Old dog Tray's [C]ever [G]faithful,
Grief cannot [D]drive him a[G]way,
He's gentle, he is [C]kind;
I'll [G]never, never find
A better friend than [D7]old dog [G]Tray.

{section: Verse 2}
[G]The forms I call'd my own
Have [C]vanished one by [G]one,
The lov'd ones, the dear ones have [D]all passed a[G]way,
Their happy smiles have flown,
Their [C]gentle voices [G]gone;
I've nothing left but [D7]old dog [G]Tray.

{section: Verse 3}
[G]When thoughts recall the past
His [C]eyes are on me [G]cast;
I know that he feels what my [D]breaking heart would [G]say;
Although he cannot speak
I'll [C]vainly, vainly [G]seek
A better friend than [D7]old dog [G]Tray.

{section: Chorus}
[G]Old dog Tray's [C]ever [G]faithful,
Grief cannot [D]drive him a[G]way,
He's gentle, he is [C]kind;
I'll [G]never, never find
A better friend than [D7]old dog [G]Tray.`,
    "Words and music: Stephen Foster (1826–1864), Firth, Pond & Co., 1853 (Foster's American Melodies No. 21). Text as in the 1853 song, checked against Heart Songs Dear to the American People, Chapple, 1909. Verses 1, 2 and the last verse with the chorus. Source: https://en.wikisource.org/wiki/Old_Dog_Tray ; https://archive.org/details/heartsongsdearto00chap",
  ],
  [
    "lorena",
    "Lorena",
    "G",
    84,
    `{section: Verse 1}
[G]The years creep slowly by, Lo[D]rena,
The [D7]snow is on the grass a[G]gain;
The sun's low down the sky, Lo[D]rena,
The [D7]frost gleams where the flowers have [G]been.
But the [C]heart throbs on as [G]warmly now
As [A7]when the summer days were [D]nigh;
Oh, the [G]sun can never dip so [C]low
A[G]down af[D7]fection's cloudless [G]sky.

{section: Verse 2}
[G]A hundred months have passed, Lo[D]rena,
Since [D7]last I held that hand in [G]mine,
And felt the pulse beat fast, Lo[D]rena,
Though [D7]mine beat faster far than [G]thine.
A [C]hundred months, 'twas [G]flowery May,
When [A7]up the hilly slope we [D]climbed,
To [G]watch the dying of the [C]day,
And [G]hear the [D7]distant church bells [G]chime.

{section: Verse 3}
[G]We loved each other then, Lo[D]rena,
More [D7]than we ever dared to [G]tell;
And what we might have been, Lo[D]rena,
Had [D7]but our lovings prospered [G]well,
But [C]then, 'tis past, the [G]years are gone,
I'll [A7]not call up their shadowy [D]forms;
I'll [G]say to them, "Lost years, sleep [C]on!
Sleep [G]on! nor [D7]heed life's pelting [G]storms."

{section: Verse 4}
[G]It matters little now, Lo[D]rena,
The [D7]past is in the eternal [G]past;
Our heads will soon lie low, Lo[D]rena,
Life's [D7]tide is ebbing out so [G]fast.
There [C]is a Future! O, thank [G]God!
Of [A7]life this is so small a [D]part!
'Tis [G]dust to dust beneath the [C]sod;
But [G]there, up [D7]there, 'tis heart to [G]heart.`,
    "Words: Rev. H. D. L. Webster; music: Joseph Philbrick Webster (1819–1875), 1857. Text as in the 1857 song, checked against Heart Songs Dear to the American People, Chapple, 1909. Verses 1, 2, 3 and 6. Source: https://en.wikisource.org/wiki/Lorena ; https://archive.org/details/heartsongsdearto00chap",
  ],
  [
    "battle-cry-freedom",
    "The Battle Cry of Freedom",
    "G",
    112,
    `{section: Verse 1}
Yes, we'll [G]rally round the flag, boys, we'll [C]rally once a[G]gain,
Shouting the battle cry of [D]freedom;
We will [G]rally from the hillside, we'll [C]gather from the [G]plain,
Shouting the [D7]battle cry of [G]freedom.

{section: Chorus}
The [G]Union forever, hur[C]rah! boys, hur[G]rah!
Down with the traitor, [A7]up with the [D]star;
While we [G]rally round the flag, boys, [C]rally once a[G]gain,
Shouting the [D7]battle cry of [G]freedom.

{section: Verse 2}
We are [G]springing to the call of our [C]brothers gone be[G]fore,
Shouting the battle cry of [D]freedom;
And we'll [G]fill the vacant ranks with a [C]million freemen [G]more,
Shouting the [D7]battle cry of [G]freedom.

{section: Verse 3}
We will [G]welcome to our numbers the [C]loyal, true and [G]brave,
Shouting the battle cry of [D]freedom;
And al[G]though they may be poor, not a [C]man shall be a [G]slave,
Shouting the [D7]battle cry of [G]freedom.

{section: Chorus}
The [G]Union forever, hur[C]rah! boys, hur[G]rah!
Down with the traitor, [A7]up with the [D]star;
While we [G]rally round the flag, boys, [C]rally once a[G]gain,
Shouting the [D7]battle cry of [G]freedom.`,
    "Words and music: George F. Root (1820–1895), 1862 (Union version). Text as in Heart Songs Dear to the American People, Chapple, 1909. Verses 1–3 of four, with the chorus. Source: https://archive.org/details/heartsongsdearto00chap ; https://archive.org/details/heartsongsdeart00chapgoog",
  ],
  [
    "tenting-tonight",
    "Tenting on the Old Camp Ground",
    "G",
    80,
    `{section: Verse 1}
We're [G]tenting tonight on the [C]old camp [G]ground,
Give us a song to [D]cheer
Our [G]weary hearts, a [C]song of [G]home,
And [D7]friends we love so [G]dear.

{section: Chorus}
[G]Many are the hearts that are [C]weary to[G]night,
Wishing for the war to [D]cease;
[G]Many are the hearts looking [C]for the [G]right,
To [D7]see the dawn of [G]peace.
Tenting tonight, [C]tenting to[G]night,
Tenting [D7]on the old camp [G]ground.

{section: Verse 2}
We're [G]tenting tonight on the [C]old camp [G]ground,
Thinking of days gone [D]by,
Of the [G]loved ones at home that [C]gave us the [G]hand,
And the [D7]tear that said "Good[G]bye!"

{section: Verse 3}
We are [G]tired of war on the [C]old camp [G]ground;
Many are dead and [D]gone
Of the [G]brave and true who've [C]left their [G]homes,
Others been [D7]wounded [G]long.

{section: Chorus}
[G]Many are the hearts that are [C]weary to[G]night,
Wishing for the war to [D]cease;
[G]Many are the hearts looking [C]for the [G]right,
To [D7]see the dawn of [G]peace.
Tenting tonight, [C]tenting to[G]night,
Tenting [D7]on the old camp [G]ground.`,
    "Words and music: Walter Kittredge (1834–1905), 1864. Text as in The Riverside Song Book, Houghton, Mifflin, 1893. Verses 1–3 of four, with the chorus. Source: https://en.wikisource.org/wiki/The_Riverside_song_book/Tenting_on_the_Old_Camp-Ground",
  ],
  [
    "marching-georgia",
    "Marching Through Georgia",
    "G",
    120,
    `{section: Verse 1}
[G]Bring the good old bugle, boys, we'll [C]sing another [G]song,
Sing it with a spirit that will [A7]start the world a[D]long,
[G]Sing it as we used to sing it, [C]fifty thousand [G]strong,
While [D7]we were marching through [G]Georgia.

{section: Chorus}
"Hur[G]rah! Hurrah! we bring the [C]jubi[G]lee!
Hurrah! Hurrah! the flag that [A7]makes us [D]free!"
So we [G]sang the chorus from At[C]lanta to the [G]sea,
While [D7]we were marching through [G]Georgia.

{section: Verse 2}
[G]Yes, and there were Union men who [C]wept with joyful [G]tears,
When they saw the honor'd flag they [A7]had not seen for [D]years;
[G]Hardly could they be restrained from [C]breaking forth in [G]cheers,
While [D7]we were marching through [G]Georgia.

{section: Verse 3}
[G]So we made a thoroughfare for [C]freedom and her [G]train,
Sixty miles in latitude, three [A7]hundred to the [D]main;
[G]Treason fled before us, for re[C]sistance was in [G]vain,
While [D7]we were marching through [G]Georgia.

{section: Chorus}
"Hur[G]rah! Hurrah! we bring the [C]jubi[G]lee!
Hurrah! Hurrah! the flag that [A7]makes us [D]free!"
So we [G]sang the chorus from At[C]lanta to the [G]sea,
While [D7]we were marching through [G]Georgia.`,
    "Words and music: Henry Clay Work (1832–1884), 1865. Text as in School Song Knapsack, ed. Henry Romaine Pattengill, 1899. Verse selection: verses 1, 3 and 5 with the chorus; verse 2 (which uses a racial slur) and verse 4 omitted. Source: https://en.wikisource.org/wiki/School_Song_Knapsack/Marching_Through_Georgia",
  ],
  [
    "tramp-tramp",
    "Tramp! Tramp! Tramp!",
    "G",
    100,
    `{section: Verse 1}
In the [G]prison cell I sit,
Thinking, [C]mother dear, of [G]you,
And our bright and happy home so [A7]far a[D]way,
And the [G]tears they fill my eyes,
Spite of [C]all that I can [G]do,
Tho' I try to cheer my [D7]comrades and be [G]gay.

{section: Chorus}
[G]Tramp, tramp, tramp, the boys are [C]marching,
O, [G]cheer up, comrades, [D]they will come,
And be[G]neath the starry flag we shall [C]breathe the air a[G]gain,
Of the free land in our [D7]own beloved [G]home.

{section: Verse 2}
In the [G]battle front we stood
When the [C]fiercest charge they [G]made,
And they swept us off a hundred [A7]men or [D]more,
But be[G]fore we reached their lines
They were [C]beaten back dis[G]mayed,
And we heard the cry of [D7]victory, o'er and [G]o'er.

{section: Chorus}
[G]Tramp, tramp, tramp, the boys are [C]marching,
O, [G]cheer up, comrades, [D]they will come,
And be[G]neath the starry flag we shall [C]breathe the air a[G]gain,
Of the free land in our [D7]own beloved [G]home.`,
    "Words and music: George F. Root (1820–1895), 1864. Text as in School Song Knapsack, ed. Henry Romaine Pattengill, 1899. Complete two-verse text of that edition, with the chorus. Source: https://en.wikisource.org/wiki/School_Song_Knapsack/Tramp,_Tramp,_Tramp",
  ],
  [
    "polly-wolly",
    "Polly Wolly Doodle",
    "G",
    120,
    `{section: Verse 1}
[G]Oh, I went down South for to see my Sal,
Sing Polly wolly doodle all the [D]day;
My Sal, she's a spunky gal,
Sing Polly wolly doodle all the [G]day.

{section: Chorus}
[G]Fare thee well, fare thee well,
Fare thee [D7]well, my fairy fay,
For I'm going to Lou'siana for to see my Susyanna,
Sing Polly wolly [G]doodle all the day.

{section: Verse 2}
[G]Oh, my Sal, she is a maiden fair,
Sing Polly wolly doodle all the [D]day;
With laughing eyes and curly hair,
Sing Polly wolly doodle all the [G]day.

{section: Verse 3}
[G]Behind the barn, down on my knees,
Sing Polly wolly doodle all the [D]day;
I thought I heard a chicken sneeze,
Sing Polly wolly doodle all the [G]day.

{section: Verse 4}
[G]Oh, a grasshopper sittin' on a railroad track,
Sing Polly wolly doodle all the [D]day;
A-pickin' his teeth with a carpet tack,
Sing Polly wolly doodle all the [G]day.

{section: Chorus}
[G]Fare thee well, fare thee well,
Fare thee [D7]well, my fairy fay,
For I'm going to Lou'siana for to see my Susyanna,
Sing Polly wolly [G]doodle all the day.`,
    "Words and music: American minstrel song (anonymous; sometimes attributed to Daniel Decatur Emmett), printed in Students' Songs, 1884. Text as in the Wikisource transcription of that song. Verse selection: verses 1, 2, 3 and 5 with the chorus, chosen from versions free of minstrel dialect. Source: https://en.wikisource.org/wiki/Polly_Wolly_Doodle",
  ],
  [
    "girl-left-behind",
    "The Girl I Left Behind Me",
    "G",
    120,
    `{section: Verse 1}
The [G]dames of France are fond and free,
And [D]Flemish lips are [G]willing,
And soft the maids of Italy,
And [D]Spanish eyes are [G]thrilling;
Still, though I bask be[C]neath their smile,
Their [G]charms fail [D]to bind me,
And my [G]heart falls back to [C]Erin's Isle,
To the [G]girl I [D7]left be[G]hind me.

{section: Verse 2}
For [G]she's as fair as Shannon's side,
And [D]purer than its [G]water,
But she refused to be my bride
Though [D]many a year I [G]sought her;
Yet, since to France I [C]sailed away,
Her [G]letters [D]oft remind me,
That I [G]promised never to [C]gainsay
The [G]girl I [D7]left be[G]hind me.

{section: Verse 3}
She [G]says, "My own dear love, come home,
My [D]friends are rich and [G]many,
Or else abroad with you I'll roam,
A [D]soldier stout as [G]any;
If you'll not come, nor [C]let me go,
I'll [G]think you [D]have resigned me."
My [G]heart nigh broke when I [C]answered "No"
To the [G]girl I [D7]left be[G]hind me.`,
    'Words: Irish, usually attributed to Thomas Davis (1814–1845) ("Author Unknown" in the source); music: the old Irish/English fife tune. Text as in Heart Songs Dear to the American People, Chapple, 1909. Verses 1–3 of four. Source: https://archive.org/details/heartsongsdeart00chapgoog ; https://archive.org/details/heartsongsdearto00chap',
  ],
  [
    "buffalo-gals",
    "Buffalo Gals",
    "G",
    110,
    `{section: Verse 1}
[G]As I went lumb'ring down the street,
[D]Down the street, [G]down the street,
A lovely gal I chanced to meet,
[D]Oh! she was [G]fair to view.

{section: Chorus}
[G]Buffalo gals, will you come out tonight,
[D]Come out tonight, [G]come out tonight,
Buffalo gals, will you come out tonight,
And [D]dance by the light of the [G]moon?

{section: Verse 2}
[G]I asked her if she'd have some talk,
[D]Have some talk, [G]have some talk,
Her feet covered up the whole sidewalk
[D]As she stood [G]side by me.

{section: Verse 3}
[G]I'd like to make that gal my wife,
[D]Gal my wife, [G]gal my wife;
I would be happy all my life
[D]If I had her [G]by my side.

{section: Chorus}
[G]Buffalo gals, will you come out tonight,
[D]Come out tonight, [G]come out tonight,
Buffalo gals, will you come out tonight,
And [D]dance by the light of the [G]moon?`,
    'Words and music: American minstrel song, published 1844 as "Lubly Fan" (attributed to John Hodges, "Cool White"). Text as in Heart Songs Dear to the American People, Chapple, 1909. Complete three-verse text of that edition with the chorus; the minstrel dialect rendered in standard spelling. Source: https://archive.org/details/heartsongsdeart00chapgoog ; https://archive.org/details/heartsongsdearto00chap',
  ],
  [
    "careless-love",
    "Careless Love",
    "G",
    80,
    `{section: Verse 1}
[G]Love, oh love, oh [D]careless love,
[G]Love, oh love, oh [D]careless love,
It's [G]love, oh love, oh [C]careless love,
You [G]see what [D7]love has done for [G]me.

{section: Verse 2}
[G]Sorrow, sorrow, [D]to my heart,
[G]Sorrow, sorrow, [D]to my heart,
[G]Sorrow, sorrow, [C]to my heart,
When [G]me and my [D7]true love have to [G]part.

{section: Verse 3}
It's a [G]pity that we [D]ever met,
It's a [G]pity that we [D]ever met,
It's a [G]pity that we [C]ever met,
For those [G]good times [D7]we'll never for[G]get.

{section: Verse 4}
Oh, I [G]cried last night and the [D]night before,
Oh, I [G]cried last night and the [D]night before,
Oh, I [G]cried last night and the [C]night before,
Going to [G]cry tonight and [D7]I'll cry no [G]more.`,
    "Words and music: traditional American (anonymous), from the R. W. Gordon collection. Text as in Carl Sandburg, The American Songbag, Harcourt, Brace, 1927. Verses 1, 2, 3 and 6. Source: https://archive.org/details/americansongbag029895mbp",
  ],
  [
    "john-henry",
    "John Henry",
    "G",
    120,
    `{section: Verse 1}
[G]John Henry told his captain
That a man was a natural man,
And before he'd let that steam drill [C]run him [G]down,
He'd fall dead with a [D7]hammer in his [G]hand,
He'd fall dead with a [D7]hammer in his [G]hand.

{section: Verse 2}
[G]John Henry said to his captain:
"Send me a twelve-pound hammer around,
A twelve-pound hammer with a [C]four-foot [G]handle,
And I beat your [D7]steam drill [G]down,
And I beat your [D7]steam drill [G]down."

{section: Verse 3}
[G]John Henry went down the railroad
With a twelve-pound hammer by his side,
He walked down the track but he [C]didn't come [G]back,
'Cause he laid down his [D7]hammer and he [G]died,
'Cause he laid down his [D7]hammer and he [G]died.

{section: Verse 4}
[G]John Henry had a little baby,
Held him in the palm of his hand.
The last words I heard the [C]poor boy [G]say:
"Son, you're going to be a [D7]steel-driving [G]man,
Son, you're going to be a [D7]steel-driving [G]man!"`,
    "Words and music: traditional African-American work song (anonymous). Text as in Carl Sandburg, The American Songbag, Harcourt, Brace, 1927. Verse selection: verses 1, 3, 5 and 7; verse 4 (which uses a racial slur) omitted, and the printed dialect rendered in standard spelling. Source: https://archive.org/details/americansongbag029895mbp",
  ],
  [
    "frankie-johnny",
    "Frankie and Johnny",
    "G",
    100,
    `{section: Verse 1}
[G]Frankie and Johnny were lovers, O lordy how they could love,
[C]Swore to be true to each other, [G]true as the stars above;
He was her [D7]man, but he done her [G]wrong, so wrong.

{section: Verse 2}
[G]Frankie and Johnny went walking, Johnny in his brand-new suit,
[C]"O good Lord," says Frankie, [G]"Don't my Johnny look cute?"
He was her [D7]man, but he done her [G]wrong, so wrong.

{section: Verse 3}
[G]Frankie went down to the hotel, looked in the window so high,
[C]There she saw her lovin' Johnny [G]a-lovin' up Alice Bly;
He was her [D7]man, but he done her [G]wrong, so wrong.

{section: Verse 4}
[G]Frankie threw back her kimono, she took out her forty-four.
[C]Root-a-toot-toot, three times she shot, [G]right through that hardwood floor,
She shot her [D7]man, 'cause he done her [G]wrong, so wrong.`,
    "Words and music: traditional American ballad (anonymous), c. 1899–1904. Text as in Carl Sandburg, The American Songbag, Harcourt, Brace, 1927. Verses 1, 3, 7 and 9 of 24; spelling lightly standardized. Source: https://archive.org/details/americansongbag029895mbp",
  ],
  [
    "casey-jones",
    "Casey Jones",
    "G",
    120,
    `{section: Verse 1}
[G]Come all you rounders, for I want you to hear,
The [C]story of a brave engi[G]neer.
Casey Jones was the rounder's [A7]name,
On a [D7]big eight-wheeler of a mighty [G]fame.

{section: Verse 2}
[G]Caller called Casey 'bout half-past four,
He [C]kissed his wife at the station [G]door,
Climbed to the cab with the orders in his [A7]hand,
He says, [D7]"This is my trip to the holy [G]land."

{section: Verse 3}
[G]Out of South Memphis yard on the fly,
Heard the [C]fireman say, "You got a white [G]eye."
Well, the switchmen knew by the engine [A7]moan
That the [D7]man at the throttle was Casey [G]Jones.

{section: Verse 4}
[G]Well, Casey Jones was all right,
He [C]stuck to his duty day and [G]night.
They loved his whistle and his ring number [A7]three,
And he [D7]came into Memphis on the old I. [G]C.`,
    'Words and music: traditional American railroad ballad (anonymous; after Wallace Saunders), on the 1900 wreck of engineer John Luther "Casey" Jones. Text as in Carl Sandburg, The American Songbag, Harcourt, Brace, 1927 (the traditional version, not the 1909 Newton–Seibert sheet-music text). Verses 1, 2, 3 and 9. Source: https://archive.org/details/americansongbag029895mbp',
  ],
  [
    "old-joe-clark",
    "Old Joe Clark",
    "A",
    120,
    `{section: Verse 1}
[A]Old Joe Clark, he killed a man
And [G]buried him in the [A]sand;
Said if he had another chance,
He'd [G]kill an[E]other [A]man.

{section: Chorus}
[A]Goodbye, old Joe Clark!
[G]Goodbye, I'm [A]gone!
Goodbye, old Joe Clark!
[G]Goodbye, [E]Betty [A]Brown!

{section: Verse 2}
[A]Old Joe Clark, he is a sharp,
[G]Creeping through the [A]timber,
Old Joe Clark shot at a lark
And [G]killed my [E]wife in the [A]window.

{section: Chorus}
[A]Goodbye, old Joe Clark!
[G]Goodbye, I'm [A]gone!
Goodbye, old Joe Clark!
[G]Goodbye, [E]Betty [A]Brown!`,
    'Words and music: traditional Appalachian (anonymous). Text as in E. C. Perrow, "Songs and Rhymes from the South", Journal of American Folk-Lore, vol. 25, 1912 (versions A, from East Tennessee, 1905, and B, from Mississippi, 1908). Both printed stanzas with the chorus; dialect spelling standardized. Source: https://archive.org/details/jstor-534806',
  ],
  [
    "cripple-creek",
    "Cripple Creek",
    "G",
    120,
    `{section: Chorus}
[G]Going to Cripple Creek, [C]going to [G]roam,
Going to Cripple Creek, [D7]going back [G]home.

{section: Verse 1}
[G]See them women laying [C]in the [G]shade,
Waiting for the money [D7]them men have [G]made.

{section: Verse 2}
[G]Roll my breeches [C]to my [G]knees
And wade old Cripple Creek [D7]when I [G]please.

{section: Chorus}
[G]Going to Cripple Creek, [C]going in a [G]run;
Going to Cripple Creek [D7]to have my [G]fun.`,
    'Words and music: traditional Appalachian fiddle song (anonymous). Text as in E. C. Perrow, "Songs and Rhymes from the South", Journal of American Folk-Lore, vol. 28, 1915 (version A, East Tennessee, 1909; closing couplet from version B, South Carolina, 1909). Complete printed text; dialect spelling standardized ("Rome [roam?]" read as roam). Source: https://archive.org/details/jstor-534506',
  ],
  [
    "after-the-ball",
    "After the Ball",
    "C",
    132,
    `{section: Verse 1}
[C]A little maiden climbed an old man's [G7]knee,
Begged for a story—"Do, Uncle, [C]please.
Why are you single; why live a[F]lone?
Have you no [C]babies; have you no [G7]home?"
"I had a [C]sweetheart years, years a[G7]go;
Where she is now pet, you will soon [C]know.
List' to my [F]story, I'll tell it [C]all,
I found her [G7]faithless, after the [C]ball."

{section: Refrain}
[C]After the ball is over,
After the break of [G7]morn—
After the dancers' leaving;
After the stars are [C]gone;
Many a heart is [C7]aching,
If you could [F]read them all;
[D7]Many the hopes that have [C]vanished,
[G7]After the [C]ball.

{section: Verse 2}
[C]Bright lights were flashing in the grand ball[G7]room,
Softly the music playing sweet [C]tunes.
There came my sweetheart, my love, my [F]own—
"I wish some [C]water; leave me a[G7]lone."
When I re[C]turned dear there stood a [G7]man,
Kissing my sweetheart as lovers [C]can.
Down fell the [F]glass dear, broken, that's [C]all,
Just as my [G7]heart was after the [C]ball.

{section: Refrain}
[C]After the ball is over,
After the break of [G7]morn—
After the dancers' leaving;
After the stars are [C]gone;
Many a heart is [C7]aching,
If you could [F]read them all;
[D7]Many the hopes that have [C]vanished,
[G7]After the [C]ball.

{section: Verse 3}
[C]Long years have passed child, I've never [G7]wed.
True to my lost love though she is [C]dead.
She tried to tell me, tried to ex[F]plain;
I would not [C]listen, pleadings were [G7]vain.
One day a [C]letter came from that [G7]man,
He was her brother—the letter [C]ran.
That's why I'm [F]lonely, no home at [C]all;
I broke her [G7]heart dear, after the [C]ball.

{section: Refrain}
[C]After the ball is over,
After the break of [G7]morn—
After the dancers' leaving;
After the stars are [C]gone;
Many a heart is [C7]aching,
If you could [F]read them all;
[D7]Many the hopes that have [C]vanished,
[G7]After the [C]ball.`,
    "Words and music: Charles K. Harris (1867–1930), written 1891, published 1892. Complete original verses and refrain. Source: https://en.wikipedia.org/wiki/After_the_Ball_(song)",
  ],
  [
    "sidewalks-new-york",
    "The Sidewalks of New York",
    "C",
    138,
    `{section: Chorus}
[C]East Side, West Side, [C7]all around the [F]town,
The [D7]tots sang "ring-around-rosie," "[G7]London Bridge is falling [C]down,"
Boys and girls to[C7]gether, [F]me and Mamie O'[A7]Rourke,
[D7]Tripped the light fan[G7]tastic on the [C]sidewalks of New York.

{section: Verse}
[C]That's where Johnny Casey, [G7]little Jimmy Crowe,
Jakey Krause, the baker, who [C]always had the dough,
Pretty Nellie [F]Shannon with a [C]dude as light as cork,
She [D7]first picked up the waltz step [G7]on the sidewalks of New [C]York.

{section: Chorus}
[C]East Side, West Side, [C7]all around the [F]town,
The [D7]tots sang "ring-around-rosie," "[G7]London Bridge is falling [C]down,"
Boys and girls to[C7]gether, [F]me and Mamie O'[A7]Rourke,
[D7]Tripped the light fan[G7]tastic on the [C]sidewalks of New York.

{section: Verse}
[C]Things have changed since those times, [G7]some are up in "G,"
Others they are wand'rers but they [C]all feel just like me,
They'd part with [F]all they've got, could they [C]once more walk
With their [D7]best girl and have a twirl [G7]on the sidewalks of New [C]York.

{section: Chorus}
[C]East Side, West Side, [C7]all around the [F]town,
The [D7]tots sang "ring-around-rosie," "[G7]London Bridge is falling [C]down,"
Boys and girls to[C7]gether, [F]me and Mamie O'[A7]Rourke,
[D7]Tripped the light fan[G7]tastic on the [C]sidewalks of New York.`,
    "Words: James W. Blake (1862–1935). Music: Charles B. Lawlor (1852–1925), 1894. Chorus with the second and third verses (the first verse, which contains an ethnic slur, is omitted). Source: https://en.wikipedia.org/wiki/The_Sidewalks_of_New_York",
  ],
  [
    "sweet-adeline",
    "Sweet Adeline",
    "C",
    80,
    `{section: Verse}
[C]In the evening when I sit alone a-[G7]dreaming
Of days gone by, love, to me so [C]dear,
There's a picture that in fancy oft ap[F]pearing
Brings back the [C]time, love, when [G7]you were [C]near.
It is then I wonder [C7]where you are, my [F]darling,
And if your [D7]heart to me is still the [G7]same,
For the sighing wind and [C]nightingale a-[A7]singing
Are [D7]breathing only your [G7]own sweet [C]name.

{section: Chorus}
[C]Sweet Adeline, my Adeline,
At [G7]night, dear heart, for you I [C]pine;
In [C7]all my [F]dreams, your fair face [A7]beams,
You're the [D7]flower of my [G7]heart, sweet Ade[C]line.`,
    "Words: Richard H. Gerard (1876–1948). Music: Harry Armstrong (1879–1951). Published by M. Witmark & Sons, 1903. First verse and chorus. Source: https://www.sheetmusicsinger.com/sweet-adeline/ ; https://en.wikipedia.org/wiki/Sweet_Adeline_(song)",
  ],
  [
    "good-old-summertime",
    "In the Good Old Summertime",
    "C",
    120,
    `{section: Chorus}
In the [C]good old summertime,
In the [F]good old summer[C]time,
Strolling thru' a shady lane
With your [D7]baby [G7]mine.
You [C]hold her hand and she holds yours,
And that's a [F]very good [D7]sign
That she's your [C]tootsie wootsie
In the [G7]good, old summer[C]time.

{section: Chorus (repeat)}
In the [C]good old summertime,
In the [F]good old summer[C]time,
Strolling thru' a shady lane
With your [D7]baby [G7]mine.
You [C]hold her hand and she holds yours,
And that's a [F]very good [D7]sign
That she's your [C]tootsie wootsie
In the [G7]good, old summer[C]time.`,
    "Words: Ren Shields (1868–1913). Music: George Evans (1870–1915). Published by Howley, Haviland and Dresser, 1902. Chorus. Source: https://en.wikisource.org/wiki/In_the_Good_Old_Summertime ; https://en.wikipedia.org/wiki/In_the_Good_Old_Summer_Time",
  ],
  [
    "regards-to-broadway",
    "Give My Regards to Broadway",
    "C",
    120,
    `{section: Chorus}
Give my regards to [C]Broadway,
Re[A7]member me to Herald [D7]Square,
Tell [G7]all the gang at Forty Second Street
That [C]I will soon be [G7]there;
[C]Whisper of how I'm yearning
To [A7]mingle with the old time [D7]throng;
Give my re[F]gards to [Fm]old Broad[C]way
And [A7]say that [D7]I'll be [G7]there e'er [C]long.

{section: Chorus (repeat)}
Give my regards to [C]Broadway,
Re[A7]member me to Herald [D7]Square,
Tell [G7]all the gang at Forty Second Street
That [C]I will soon be [G7]there;
[C]Whisper of how I'm yearning
To [A7]mingle with the old time [D7]throng;
Give my re[F]gards to [Fm]old Broad[C]way
And [A7]say that [D7]I'll be [G7]there e'er [C]long.`,
    "Words and music: George M. Cohan (1878–1942), from Little Johnny Jones; published by F. A. Mills, 1904. Chorus. Source: https://www.sheetmusicsinger.com/give-my-regards-to-broadway/ ; https://en.wikipedia.org/wiki/Give_My_Regards_to_Broadway",
  ],
  [
    "meet-me-st-louis",
    "Meet Me in St. Louis, Louis",
    "C",
    138,
    `{section: Verse 1}
[C]When Louis came home to the [G7]flat,
He hung up his coat and his [C]hat,
He gazed all around, but no [F]wifey he found,
So he [D7]said, "Where can Flossie be [G7]at?"
A [C]note on the table he [G7]spied,
He read it just once, then he [C]cried.
It [C7]ran, "Louis dear, it's too [F]slow for me here,
So I [D7]think I will [G7]go for a [C]ride."

{section: Chorus}
[C]Meet me in St. Louis, Louis, [G7]meet me at the fair,
Don't tell me the lights are shining [C]any place but there;
We will [C7]dance the Hoochee [F]Koochee,
[D7]I will be your tootsie [G7]wootsie,
If you will [C]meet me in St. Louis, [A7]Louis,
[D7]Meet me [G7]at the [C]fair.

{section: Verse 2}
[C]The dresses that hung in the [G7]hall
Were gone, she had taken them [C]all;
She took all his rings and the [F]rest of his things,
The [D7]picture he missed from the [G7]wall.
"What! [C]moving!" the janitor [G7]said,
"Your rent is paid three months a[C]head."
"What [C7]good is the flat?" said poor [F]Louis, "Read that."
And the [D7]janitor [G7]smiled as he [C]read:

{section: Chorus}
[C]Meet me in St. Louis, Louis, [G7]meet me at the fair,
Don't tell me the lights are shining [C]any place but there;
We will [C7]dance the Hoochee [F]Koochee,
[D7]I will be your tootsie [G7]wootsie,
If you will [C]meet me in St. Louis, [A7]Louis,
[D7]Meet me [G7]at the [C]fair.`,
    "Words: Andrew B. Sterling (1874–1955). Music: Kerry Mills (1869–1948). Published by F. A. Mills, New York, 1904. First two verses and chorus. Source: https://www.sheetmusicsinger.com/meet-me-in-st-louis-louis/ ; https://en.wikipedia.org/wiki/Meet_Me_in_St._Louis,_Louis",
  ],
  [
    "old-apple-tree",
    "In the Shade of the Old Apple Tree",
    "C",
    90,
    `{section: Chorus}
In the [C]shade of the old apple tree,
Where the [G7]love in your eyes I could see,
Where the [C]voice that I heard,
Like the [C7]song of a bird,
Seemed to [F]whisper sweet [D7]music to [G7]me,
I could [C]hear the dull buzz of the bee
In the [E7]blossoms as you [Am]said to me,
"With a [F]heart that is true,
I'll be [C]waiting for [A7]you,
In the [D7]shade of the [G7]old apple [C]tree."

{section: Chorus (repeat)}
In the [C]shade of the old apple tree,
Where the [G7]love in your eyes I could see,
Where the [C]voice that I heard,
Like the [C7]song of a bird,
Seemed to [F]whisper sweet [D7]music to [G7]me,
I could [C]hear the dull buzz of the bee
In the [E7]blossoms as you [Am]said to me,
"With a [F]heart that is true,
I'll be [C]waiting for [A7]you,
In the [D7]shade of the [G7]old apple [C]tree."`,
    "Words: Harry Williams (1879–1922). Music: Egbert Van Alstyne (1878–1951), 1905. Chorus. Source: https://en.wikipedia.org/wiki/In_the_Shade_of_the_Old_Apple_Tree",
  ],
  [
    "sun-shines-nellie",
    "Wait 'Till the Sun Shines, Nellie",
    "C",
    112,
    `{section: Verse 1}
[C]On a Sunday morn, sat a [G7]maid forlorn
With her sweetheart by her [C]side;
Through the window pane, she [G7]looked at the rain,
"We must stay home, Joe," she [C]cried;
"There's a [C7]picnic too, at the [F]Old Point View,
It's a [D7]shame it rained to[G7]day."
Then the [C]boy drew near, kissed a[A7]way each tear,
And she [D7]heard him softly [G7]say:

{section: Chorus}
[C]Wait 'till the sun shines, Nellie, [G7]when the clouds go drifting [C]by,
We will be happy, Nellie, [D7]don't you [G7]sigh;
[C]Down lover's lane we'll [C7]wander, [F]sweethearts [D7]you and [G7]I,
[C]Wait 'till the sun shines, [A7]Nellie, [D7]bye [G7]and [C]bye.

{section: Verse 2}
[C]"How I long," she sighed, "for a [G7]trolley ride
Just to show my brand new [C]gown."
Then she gazed on high, with a [G7]gladsome cry,
For the sun came shining [C]down;
And she [C7]looked so sweet, on the [F]big front seat,
As the [D7]car sped on its [G7]way,
And she [C]whispered low, "Say, you're [A7]all right, Joe,
You just [D7]won my heart to[G7]day."

{section: Chorus}
[C]Wait 'till the sun shines, Nellie, [G7]when the clouds go drifting [C]by,
We will be happy, Nellie, [D7]don't you [G7]sigh;
[C]Down lover's lane we'll [C7]wander, [F]sweethearts [D7]you and [G7]I,
[C]Wait 'till the sun shines, [A7]Nellie, [D7]bye [G7]and [C]bye.`,
    "Words: Andrew B. Sterling (1874–1955). Music: Harry Von Tilzer (1872–1946). Published by Harry Von Tilzer Music, New York, 1905. Both verses and chorus. Source: https://sheetmusicsinger.com/wait-till-the-sun-shines-nellie ; https://en.wikipedia.org/wiki/Wait_Till_the_Sun_Shines,_Nellie",
  ],
  [
    "grand-old-flag",
    "You're a Grand Old Flag",
    "C",
    120,
    `{section: Chorus}
You're a [C]grand old flag,
You're a high-flying flag,
And for[G7]ever in peace may you wave.
You're the emblem of the land I love,
The [C]home of the free and the brave.
Ev'ry [C7]heart beats true
'Neath the [F]Red, White and Blue,
Where there's [D7]never a boast or [G7]brag.
But should [C]auld acquaintance be for[A7]got,
Keep your [D7]eye on the [G7]grand old [C]flag.

{section: Chorus (repeat)}
You're a [C]grand old flag,
You're a high-flying flag,
And for[G7]ever in peace may you wave.
You're the emblem of the land I love,
The [C]home of the free and the brave.
Ev'ry [C7]heart beats true
'Neath the [F]Red, White and Blue,
Where there's [D7]never a boast or [G7]brag.
But should [C]auld acquaintance be for[A7]got,
Keep your [D7]eye on the [G7]grand old [C]flag.`,
    "Words and music: George M. Cohan (1878–1942), from George Washington, Jr., 1906. Chorus. Source: https://en.wikipedia.org/wiki/You%27re_a_Grand_Old_Flag ; https://en.wikisource.org/wiki/You%27re_A_Grand_Old_Flag",
  ],
  [
    "shine-on-harvest-moon",
    "Shine On, Harvest Moon",
    "C",
    100,
    `{section: Verse}
[C]The night was mighty dark so you could [G7]hardly see,
For the moon refused to [C]shine.
Couple sitting underneath a [G7]willow tree,
For love they did [C]pine.
Little maid was [F]kinda 'fraid of darkness
So she [C]said, "I guess I'll [A7]go."
[D7]Boy began to sigh, looked up at the sky,
And [G7]told the moon his little tale of woe:

{section: Chorus}
Oh, [E7]shine on, shine on, harvest [A7]moon
Up in the sky;
[D7]I ain't had no lovin'
Since [G7]April, January, June or July.
[C]Snow time ain't no [C7]time to stay
[F]Outdoors and [Fm]spoon;
So [C]shine on, shine on, [A7]harvest moon,
[D7]For me [G7]and my [C]gal.`,
    "Words and music: Nora Bayes (1880–1928) and Jack Norworth (1879–1959), 1908. First verse and chorus. Source: https://en.wikipedia.org/wiki/Shine_On,_Harvest_Moon",
  ],
  [
    "silvery-moon",
    "By the Light of the Silvery Moon",
    "C",
    120,
    `{section: Verse}
[C]Place park, scene dark,
Silv'ry moon is [G7]shining thro' the trees;
Cast two, me, you,
Sound of kisses [C]floating on the breeze.
Act one, be[C7]gun,
[F]Dialogue, "Where would you like to [D7]spoon?"
[G7]My cue, with you,
[D7]Underneath the [G7]silv'ry moon.

{section: Chorus}
By the [C]light of the silvery moon,
I want to [G7]spoon,
To my honey I'll croon love's [C]tune,
Honey[C7]moon keep a-shining in [F]June,
Your silv'ry [A7]beams will bring love [D7]dreams,
We'll be [G7]cuddling soon
By the silvery [C]moon.

{section: Verse 2}
[C]Act two, scene new,
Roses blooming [G7]all around the place;
Cast three, you, me,
Preacher with a [C]solemn looking face.
Choir sings, bell [C7]rings,
[F]Preacher: "You are wed for[D7]evermore."
[G7]Act two, all through,
[D7]Ev'ry night the [G7]same encore.

{section: Chorus}
By the [C]light of the silvery moon,
I want to [G7]spoon,
To my honey I'll croon love's [C]tune,
Honey[C7]moon keep a-shining in [F]June,
Your silv'ry [A7]beams will bring love [D7]dreams,
We'll be [G7]cuddling soon
By the silvery [C]moon.`,
    "Words: Edward Madden (1878–1952). Music: Gus Edwards (1879–1945), 1909. Complete verses and chorus. Source: https://en.wikisource.org/wiki/By_the_Light_of_the_Silvery_Moon",
  ],
  [
    "call-you-sweetheart",
    "Let Me Call You Sweetheart",
    "C",
    100,
    `{section: Verse 1}
[C]I am dreaming, Dear, of [G7]you, day by [C]day,
Dreaming when the skies are [D7]blue, when they're [G7]gray;
When the [C]silv'ry moonlight [C7]gleams, still I [F]wander on in dreams,
In a [D7]land of love, it seems, [G7]just with you.

{section: Chorus}
Let me [C]call you "Sweetheart," I'm in [D7]love with you,
[G7]Let me hear you whisper that you [C]love me [G7]too;
[C]Keep the love-light glowing [E7]in your eyes so [Am]true,
[D7]Let me call you "[G7]Sweetheart," I'm in love with [C]you.

{section: Verse 2}
[C]Longing for you all the [G7]while, more and [C]more,
Longing for the sunny [D7]smile, I a[G7]dore;
Birds are [C]singing far and [C7]near, roses [F]blooming everywhere,
You a[D7]lone my heart can cheer, [G7]you, just you.

{section: Chorus}
Let me [C]call you "Sweetheart," I'm in [D7]love with you,
[G7]Let me hear you whisper that you [C]love me [G7]too;
[C]Keep the love-light glowing [E7]in your eyes so [Am]true,
[D7]Let me call you "[G7]Sweetheart," I'm in love with [C]you.`,
    "Words: Beth Slater Whitson (1879–1930). Music: Leo Friedman (1869–1927), 1910. Both verses and chorus. Source: https://en.wikipedia.org/wiki/Let_Me_Call_You_Sweetheart",
  ],
  [
    "old-mill-stream",
    "Down by the Old Mill Stream",
    "C",
    100,
    `{section: Verse 1}
[C]My darling I am dreaming of the [F]days gone [C]by,
When you and I were sweethearts be[D7]neath the summer [G7]sky;
Your [C]hair has turned to silver, the [F]gold has faded [C]too;
But [A7]still I will remember, [D7]where I [G7]first met [C]you.

{section: Chorus}
Down by the [C]old mill stream
Where I first met [G7]you,
With your eyes of blue,
Dressed in gingham too,
It was [C]there I knew that you [C7]loved me [F]true,
You were six[C]teen, my village [A7]queen,
By the [D7]old [G7]mill [C]stream.

{section: Verse 2}
[C]The old mill wheel is silent and has [F]fallen [C]down,
The old oak tree has withered and [D7]lies there on the [G7]ground;
While [C]you and I are sweethearts the [F]same as days of [C]yore;
Al[A7]though we've been together, [D7]forty [G7]years and [C]more.

{section: Chorus}
Down by the [C]old mill stream
Where I first met [G7]you,
With your eyes of blue,
Dressed in gingham too,
It was [C]there I knew that you [C7]loved me [F]true,
You were six[C]teen, my village [A7]queen,
By the [D7]old [G7]mill [C]stream.`,
    "Words and music: Tell Taylor (1876–1937), 1910. Both verses and chorus. Source: https://en.wikipedia.org/wiki/Down_by_the_Old_Mill_Stream",
  ],
  [
    "girl-like-dear-old-dad",
    "I Want a Girl (Just Like the Girl That Married Dear Old Dad)",
    "C",
    110,
    `{section: Verse 1}
[C]When I was a boy my mother [G7]often said to me,
Get married boy and see how [C]happy you will be;
I have looked all over, but [F]no girlie can I find,
Who [D7]seems to be just like the little [G7]girl I have in mind,
I will [C]have to look around [D7]until the right one I have [G7]found.

{section: Chorus}
I [C]want a girl, just like the girl that [E7]married dear old [A7]Dad,
She [D7]was a pearl and the [G7]only girl that [C]Daddy ever [G7]had,
A [C]good old fashioned girl with [C7]heart so [F]true,
[D7]One who loves nobody else but [G7]you,
I [C]want a girl, just [A7]like the girl that [D7]married [G7]dear old [C]Dad.

{section: Verse 2}
[C]By the old mill stream there sit a [G7]couple old and gray,
Though years have rolled away, their [C]hearts are young today.
Mother dear looks up at Dad with [F]love light in her eye,
He [D7]steals a kiss, a fond embrace, while [G7]ev'ning breezes sigh,
They're as [C]happy as can be, so [D7]that's the kind of love for [G7]me.

{section: Chorus}
I [C]want a girl, just like the girl that [E7]married dear old [A7]Dad,
She [D7]was a pearl and the [G7]only girl that [C]Daddy ever [G7]had,
A [C]good old fashioned girl with [C7]heart so [F]true,
[D7]One who loves nobody else but [G7]you,
I [C]want a girl, just [A7]like the girl that [D7]married [G7]dear old [C]Dad.`,
    "Words: William Dillon (1877–1966). Music: Harry Von Tilzer (1872–1946), 1911. Both verses and chorus, as in the 1911 sheet music. Source: https://en.wikipedia.org/wiki/I_Want_a_Girl_(Just_Like_the_Girl_That_Married_Dear_Old_Dad)",
  ],
  [
    "irish-eyes-smiling",
    "When Irish Eyes Are Smiling",
    "C",
    100,
    `{section: Verse 1}
[C]There's a tear in your eye and I'm [G7]wondering why,
For it never should be there at [C]all;
With such pow'r in your smile, sure a [G7]stone you'd beguile,
So there's never a tear-drop should [C]fall;
When your sweet lilting [C7]laughter's like [F]some fairy song,
And your [D7]eyes twinkle bright as can [G7]be;
You should [C]laugh all the while and all [A7]other times, smile,
And [D7]now smile a smile for [G7]me.

{section: Chorus}
When [C]Irish eyes are smiling,
Sure it's [G7]like a morn in [C]Spring,
In the [C7]lilt of Irish [F]laughter
You can [D7]hear the angels [G7]sing.
When [C]Irish hearts are happy,
[C7]All the world seems [F]bright and gay,
And when [C]Irish eyes are [A7]smiling,
Sure, they [D7]steal your [G7]heart a[C]way.

{section: Verse 2}
[C]For your smile is a part of the [G7]love in your heart,
And it makes even sunshine more [C]bright;
Like the linnet's sweet song, crooning [G7]all the day long,
Comes your laughter so tender and [C]light;
For the spring-time of [C7]life is the [F]sweetest of all,
There is [D7]ne'er a real care or re[G7]gret;
And while [C]spring-time is ours through[A7]out all of youth's hours,
Let us [D7]smile each chance we [G7]get.

{section: Chorus}
When [C]Irish eyes are smiling,
Sure it's [G7]like a morn in [C]Spring,
In the [C7]lilt of Irish [F]laughter
You can [D7]hear the angels [G7]sing.
When [C]Irish hearts are happy,
[C7]All the world seems [F]bright and gay,
And when [C]Irish eyes are [A7]smiling,
Sure, they [D7]steal your [G7]heart a[C]way.`,
    "Words: Chauncey Olcott (1858–1932) and George Graff Jr. (1886–1973). Music: Ernest R. Ball (1878–1927), 1912. Both verses and chorus. Source: https://en.wikipedia.org/wiki/When_Irish_Eyes_Are_Smiling",
  ],
  [
    "long-way-tipperary",
    "It's a Long Way to Tipperary",
    "C",
    116,
    `{section: Verse 1}
[C]Up to mighty London
Came an Irishman one [G7]day.
All the streets were paved with gold,
So everyone was [C]gay,
Singing songs of [F]Piccadilly,
[C]Strand and Leicester [A7]Square,
Till [D7]Paddy got excited,
And he [G7]shouted to them there:

{section: Chorus}
It's a [C]long way to Tipperary,
It's a [F]long way to [C]go.
It's a long way to Tipperary,
To the [D7]sweetest girl I [G7]know!
[C]Goodbye, Piccadilly,
[F]Farewell, Leicester [E7]Square!
It's a [F]long long way to [C]Tipperary,
But my [D7]heart's [G7]right [C]there.

{section: Verse 2}
[C]Paddy wrote a letter
To his Irish Molly-[G7]O,
Saying, "Should you not receive it,
Write and let me [C]know!"
"If I make mis[F]takes in spelling,
[C]Molly, dear," said [A7]he,
"Re[D7]member, it's the pen that's bad,
Don't [G7]lay the blame on me!"

{section: Chorus}
It's a [C]long way to Tipperary,
It's a [F]long way to [C]go.
It's a long way to Tipperary,
To the [D7]sweetest girl I [G7]know!
[C]Goodbye, Piccadilly,
[F]Farewell, Leicester [E7]Square!
It's a [F]long long way to [C]Tipperary,
But my [D7]heart's [G7]right [C]there.`,
    "Words and music: Jack Judge (1872–1938) and Harry Williams (1874–1924), 1912. First two verses and chorus. Source: https://en.wikipedia.org/wiki/It%27s_a_Long_Way_to_Tipperary",
  ],
  [
    "pack-up-your-troubles",
    "Pack Up Your Troubles in Your Old Kit-Bag",
    "C",
    120,
    `{section: Verse 1}
[C]Private Perks is a funny little codger
With a [G7]smile—a funny smile.
Five feet none, he's an artful little dodger
With a [C]smile—a funny smile.
[F]Flush or broke he'll [C]have his little joke,
He [D7]can't be sup[G7]pressed.
[C]All the other fellows [A7]have to grin
When [D7]he gets this off his [G7]chest.

{section: Refrain}
[C]Pack up your troubles in your [G7]old kit-bag,
And [C]smile, smile, smile.
While you've a lucifer to [G7]light your fag,
[A7]Smile, boys, [D7]that's the [G7]style.
[C]What's the use of [F]worrying?
It [C]never was [D7]worth while,—[G7]so
[C]Pack up your troubles in your [G7]old kit-bag,
And [C]smile, smile, smile.

{section: Verse 2}
[C]Private Perks went a marching into Flanders
With his [G7]smile—his funny smile.
He was loved by the privates and commanders
For his [C]smile—his funny smile.
[F]When a throng of [C]Bosches came along
With a [D7]mighty [G7]swing,
[C]Perks yelled out, "This [A7]little bunch is mine!
Keep your [D7]hands down, boys, and [G7]sing."

{section: Refrain}
[C]Pack up your troubles in your [G7]old kit-bag,
And [C]smile, smile, smile.
While you've a lucifer to [G7]light your fag,
[A7]Smile, boys, [D7]that's the [G7]style.
[C]What's the use of [F]worrying?
It [C]never was [D7]worth while,—[G7]so
[C]Pack up your troubles in your [G7]old kit-bag,
And [C]smile, smile, smile.`,
    "Words: George Asaf (George Henry Powell, 1880–1951). Music: Felix Powell (1878–1942), 1915. First two verses and refrain, text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Secular/Private_Perks_Is_a_Funny_Little_Codger",
  ],
  [
    "home-fires-burning",
    "Keep the Home Fires Burning",
    "C",
    96,
    `{section: Verse 1}
[C]They were summoned from the hillside,
They were [G7]called in from the glen,
And the [C]country found them ready
At the [D7]stirring call for [G7]men.
Let no [C]tears add to their hardship
As the [F]soldiers pass a[C]long,
And al[A7]though your heart is breaking,
[D7]Make it sing this cheery [G7]song:

{section: Chorus}
[C]Keep the home fires burning,
[G7]While your hearts are yearning,
[C]Though your lads are [F]far away
They [D7]dream of [G7]home;
[C]There's a silver lining
[E7]Through the dark cloud [Am]shining,
[F]Turn the dark cloud [C]inside out
[G7]Till the boys come [C]home.

{section: Verse 2}
[C]Overseas there came a pleading,
"Help a [G7]nation in distress";
And we [C]gave our glorious laddies,
Honor [D7]made us do no [G7]less.
For no [C]gallant Son of Freedom
To a [F]tyrant's yoke should [C]bend,
And a [A7]noble heart must answer
[D7]To the sacred call of "[G7]Friend."

{section: Chorus}
[C]Keep the home fires burning,
[G7]While your hearts are yearning,
[C]Though your lads are [F]far away
They [D7]dream of [G7]home;
[C]There's a silver lining
[E7]Through the dark cloud [Am]shining,
[F]Turn the dark cloud [C]inside out
[G7]Till the boys come [C]home.`,
    'Words: Lena Guilbert Ford (1870–1918). Music: Ivor Novello (1893–1951). Published 1914 as "Till the Boys Come Home", retitled 1915. Both verses and chorus. Source: https://www.sheetmusicsinger.com/keep-the-home-fires-burning/ ; https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Secular/Keep_the_Home-Fires_Burning',
  ],
  [
    "over-there",
    "Over There",
    "C",
    120,
    `{section: Verse}
[C]Johnnie get your gun,
Get your gun, get your gun,
[G7]Take it on the run,
On the run, on the run,
[C]Hear them calling you and me,
[G7]Every son of liberty.
[C]Hurry right away,
No delay, go today,
[G7]Make your daddy glad
To have had such a lad,
[C]Tell your sweetheart [F]not to pine,
To be [D7]proud her boy's in [G7]line.

{section: Refrain}
[C]Over there, over there,
Send the [G7]word, send the word over there
That the [C]Yanks are coming,
The Yanks are coming,
The [D7]drums rum-tumming every[G7]where.
So pre[C]pare, say a pray'r,
Send the [G7]word, send the word to be[C]ware.
We'll be [F]over, we're coming [C]over,
And we [D7]won't come back till it's [G7]over, over [C]there.`,
    "Words and music: George M. Cohan (1878–1942), 1917. First verse and refrain. Source: https://en.wikisource.org/wiki/Over_There_(1917) ; https://en.wikipedia.org/wiki/Over_There",
  ],
  [
    "forever-blowing-bubbles",
    "I'm Forever Blowing Bubbles",
    "C",
    100,
    `{section: Verse 1}
[C]I'm dreaming dreams,
I'm [G7]scheming schemes,
I'm building castles [C]high.
They're born anew,
Their [D7]days are few,
Just like a sweet butter[G7]fly.
And as the [C]daylight is [C7]dawning,
They [D7]come again in the [G7]morning.

{section: Chorus}
I'm [C]forever blowing bubbles,
[G7]Pretty bubbles in the [C]air.
They fly so [C7]high,
Nearly [F]reach the sky,
Then like my [D7]dreams,
They fade and [G7]die.
[C]Fortune's always hiding,
I've [A7]looked every[D7]where,
I'm forever blowing [G7]bubbles,
Pretty bubbles in the [C]air.

{section: Verse 2}
[C]When shadows creep,
When [G7]I'm asleep,
To lands of hope I [C]stray.
Then at daybreak
When [D7]you awake,
Your bluebird flutters a[G7]way.
Happiness [C]new seemed so [C7]near me,
Happiness [D7]come forth and [G7]heal me.

{section: Chorus}
I'm [C]forever blowing bubbles,
[G7]Pretty bubbles in the [C]air.
They fly so [C7]high,
Nearly [F]reach the sky,
Then like my [D7]dreams,
They fade and [G7]die.
[C]Fortune's always hiding,
I've [A7]looked every[D7]where,
I'm forever blowing [G7]bubbles,
Pretty bubbles in the [C]air.`,
    "Words: Jaan Kenbrovin (pen name of James Kendis, James Brockman and Nat Vincent). Music: John William Kellette (1873–1922), 1919 (The Passing Show of 1918). Both verses and chorus as first published. Source: https://en.wikipedia.org/wiki/I%27m_Forever_Blowing_Bubbles",
  ],
  [
    "aint-we-got-fun",
    "Ain't We Got Fun",
    "C",
    126,
    `{section: Chorus}
[C]Every morning,
Every evening,
[G7]Ain't we got fun?
Not much money,
Oh, but honey,
[C]Ain't we got fun?
The [F]rent's unpaid, dear,
We [C]haven't a bus,
But [D7]smiles were made, dear,
For [G7]people like us.
In the [C]winter, in the summer,
[G7]Don't we have fun?
Times are bum and getting bummer,
[C]Still we have fun.
There's [F]nothing surer,
The [C]rich get rich and the [A7]poor get children;
[D7]In the meantime,
[G7]In the between time,
[C]Ain't we got fun?`,
    "Words: Raymond B. Egan (1890–1952) and Gus Kahn (1886–1941). Music: Richard A. Whiting (1891–1938), 1921. First chorus. Source: https://en.wikisource.org/wiki/Ain%27t_We_Got_Fun",
  ],
  [
    "five-foot-two",
    "Five Foot Two, Eyes of Blue",
    "C",
    132,
    `{section: Chorus}
[C]Five foot two, [E7]eyes of blue,
But [A7]oh! what those five foot could do,
Has [D7]anybody [G7]seen my [C]gal? [G7]
[C]Turned-up nose, [E7]turned-down hose,
[A7]Flapper, yes sir, one of those,
Has [D7]anybody [G7]seen my [C]gal?
Now if you [E7]run into a five-foot-two
[A7]Covered with fur,
[D7]Diamond rings, and all those things,
[G7]Bet your life it isn't her,
But [C]could she love, [E7]could she woo,
[A7]Could she, could she, could she coo!
Has [D7]anybody [G7]seen my [C]gal?`,
    'Words: Sam M. Lewis (1885–1959) and Joe Young (1889–1939). Music: Ray Henderson (1896–1970), 1925, published as "Has Anybody Seen My Girl?". Chorus. Source: https://en.wikipedia.org/wiki/Five_Foot_Two,_Eyes_of_Blue',
  ],
  [
    "bye-bye-blackbird",
    "Bye Bye Blackbird",
    "C",
    120,
    `{section: Verse 1}
[C]Blackbird, blackbird,
[Am]Singing the blues all day
[D7]Right outside of my [G7]door.
[C]Blackbird, blackbird,
[Am]Why do you sit and say,
"[D7]There's no sunshine in [G7]store"?
[C]All through the winter you [F]hung around,
[D7]Now I begin to feel [G7]homeward bound.
[C]Blackbird, blackbird,
[Am]Got to be on my way,
[D7]Where there's sunshine ga[G7]lore.

{section: Chorus}
[C]Pack up all my care and woe,
[Cdim]Here I go [G7]singing low,
Bye bye [C]blackbird.
Where's somebody [C7]waits for me,
[F]Sugar is sweet, so is [D7]she,
[G7]Bye bye [C]blackbird.
No one here can [Gm]love and under[A7]stand me,
[Dm]Oh! What hard luck [A7]stories they all [Dm]hand me. [G7]
[C]Make my bed and [E7]light the light,
[Am]I'll arrive [C7]late tonight,
[F]Blackbird, [G7]bye [C]bye.

{section: Verse 2}
[C]Bluebird, bluebird,
[Am]Calling me far away,
[D7]I've been longing for [G7]you.
[C]Bluebird, bluebird,
[Am]What do I hear you say,
"[D7]Skies are turning to [G7]blue"?
[C]I'm like a flower that's [F]fading here,
[D7]Where ev'ry hour is [G7]one long tear.
[C]Bluebird, bluebird,
[Am]This is my lucky day,
[D7]Now my dreams will come [G7]true.

{section: Chorus}
[C]Pack up all my care and woe,
[Cdim]Here I go [G7]singing low,
Bye bye [C]blackbird.
Where's somebody [C7]waits for me,
[F]Sugar is sweet, so is [D7]she,
[G7]Bye bye [C]blackbird.
No one here can [Gm]love and under[A7]stand me,
[Dm]Oh! What hard luck [A7]stories they all [Dm]hand me. [G7]
[C]Make my bed and [E7]light the light,
[Am]I'll arrive [C7]late tonight,
[F]Blackbird, [G7]bye [C]bye.`,
    "Words: Mort Dixon (1892–1956). Music: Ray Henderson (1896–1970), 1926. Both verses and chorus. Source: https://en.wikisource.org/wiki/Bye_Bye_Blackbird",
  ],
  [
    "eternal-father",
    "Eternal Father, Strong to Save",
    "C",
    76,
    `{section: Verse 1}
[C]Eternal Father! [Am]strong to save,
Whose [F]arm hath bound the [G]restless wave,
Who [C]bidd'st the mighty [Em]ocean deep
Its [F]own appointed [G]limits keep:
Oh, [Am]hear us when we [Em]cry to Thee
For [F]those in [G]peril [G7]on the [C]sea!

{section: Verse 2}
[C]O Christ, whose voice the [Am]waters heard,
And [F]hushed their raging [G]at Thy word,
Who [C]walkedst on the [Em]foaming deep,
And [F]calm amid the [G]storm didst sleep:
Oh, [Am]hear us when we [Em]cry to Thee
For [F]those in [G]peril [G7]on the [C]sea!

{section: Verse 3}
[C]O Holy Spirit! [Am]who didst brood
Up[F]on the waters [G]dark and rude,
And [C]bid their angry [Em]tumult cease,
And [F]give, for wild con[G]fusion, peace:
Oh, [Am]hear us when we [Em]cry to Thee
For [F]those in [G]peril [G7]on the [C]sea!

{section: Verse 4}
[C]O Trinity of [Am]love and power!
Our [F]brethren shield in [G]danger's hour;
From [C]rock and tempest, [Em]fire and foe,
Pro[F]tect them where[G]so'er they go;
Thus [Am]evermore shall [Em]rise to Thee
Glad [F]hymns of [G]praise from [G7]land and [C]sea.`,
    "Words: William Whiting (1825–1878), 1860. Music: MELITA, John Bacchus Dykes (1823–1876), 1861. Text as in The Canadian Soldiers' Song Book, 1918, No. 143. All four stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Eternal_Father_Strong_to_Save",
  ],
  [
    "i-need-thee",
    "I Need Thee Every Hour",
    "G",
    84,
    `{section: Verse 1}
I [G]need Thee every hour, most [D]gracious Lord;
No [G]tender voice like [C]Thine can [G]peace af[D]ford.

{section: Refrain}
I [G]need Thee, oh, I [C]need Thee; every [G]hour I need [D]Thee;
Oh, [G]bless me now, my [C]Saviour! I [G]come [D]to [G]Thee.

{section: Verse 2}
I [G]need Thee every hour, stay [D]Thou near by;
Temp[G]tations lose their [C]power when [G]Thou art [D]nigh.

{section: Refrain}
I [G]need Thee, oh, I [C]need Thee; every [G]hour I need [D]Thee;
Oh, [G]bless me now, my [C]Saviour! I [G]come [D]to [G]Thee.

{section: Verse 3}
I [G]need Thee every hour, in [D]joy or pain;
Come [G]quickly and a[C]bide, or [G]life is [D]vain.

{section: Refrain}
I [G]need Thee, oh, I [C]need Thee; every [G]hour I need [D]Thee;
Oh, [G]bless me now, my [C]Saviour! I [G]come [D]to [G]Thee.

{section: Verse 4}
I [G]need Thee every hour, most [D]Holy One:
Oh, [G]make me Thine in[C]deed, Thou [G]blessed [D]Son.

{section: Refrain}
I [G]need Thee, oh, I [C]need Thee; every [G]hour I need [D]Thee;
Oh, [G]bless me now, my [C]Saviour! I [G]come [D]to [G]Thee.`,
    "Words: Annie Sherwood Hawks (1835–1918), 1872. Music: Robert Lowry (1826–1899), 1872. Text as in The Canadian Soldiers' Song Book, 1918, No. 151. Stanzas 1, 2, 3 and 5 of 5, with the refrain printed after stanza 1. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/I_Need_Thee_Every_Hour",
  ],
  [
    "o-god-our-help",
    "O God, Our Help in Ages Past",
    "G",
    80,
    `{section: Verse 1}
O [G]God, our [Em]help in [C]ages [D]past,
Our [G]hope for [C]years to [D]come,
Our [G]shelter [Em]from the [Am]stormy [D]blast,
And [G]our e[D]ternal [G]home.

{section: Verse 2}
Under the [G]shadow [Em]of Thy [C]throne [D]
Thy [G]saints have [C]dwelt se[D]cure;
Suf[G]ficient [Em]is Thine [Am]arm a[D]lone,
And [G]our de[D]fence is [G]sure.

{section: Verse 3}
Be[G]fore the [Em]hills in [C]order [D]stood,
Or [G]earth re[C]ceived her [D]frame,
From [G]ever[Em]lasting [Am]Thou art [D]God,
To [G]endless [D]years the [G]same.

{section: Verse 4}
A [G]thousand [Em]ages [C]in Thy [D]sight
Are [G]like an [C]evening [D]gone;
Short [G]as the [Em]watch that [Am]ends the [D]night
Be[G]fore the [D]rising [G]sun.

{section: Verse 5}
Time, [G]like an [Em]ever-[C]rolling [D]stream,
Bears [G]all its [C]sons a[D]way;
They [G]fly for[Em]gotten, [Am]as a [D]dream
Dies [G]at the [D]opening [G]day.

{section: Verse 6}
O [G]God, our [Em]help in [C]ages [D]past,
Our [G]hope for [C]years to [D]come,
Be [G]Thou our [Em]guard while [Am]life shall [D]last,
And [G]our e[D]ternal [G]home.`,
    "Words: Isaac Watts (1674–1748), 1719, based on Psalm 90. Music: ST. ANNE, attributed to William Croft (1678–1727), 1708. Text as in The Canadian Soldiers' Song Book, 1918, No. 154. All six stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/O_God,_Our_Help_in_Ages_Past",
  ],
  [
    "roll-called-yonder",
    "When the Roll Is Called Up Yonder",
    "G",
    104,
    `{section: Verse 1}
When the [G]trumpet of the Lord shall sound, and time shall be no more,
And the morning breaks e[A7]ternal, bright and [D]fair;
When the [G]saved of earth shall gather over [C]on the other shore,
And the [G]roll is called up [D]yonder, I'll be [G]there.

{section: Chorus}
When the [G]roll is called up yonder,
When the roll is called up [D]yonder,
When the [G]roll is called up yonder,
When the [C]roll is [G]called up [D]yonder, I'll be [G]there.

{section: Verse 2}
On that [G]bright and cloudless morning, when the dead in Christ shall rise,
And the glory of His [A7]resurrection [D]share;
When His [G]chosen ones shall gather to their [C]home beyond the skies,
And the [G]roll is called up [D]yonder, I'll be [G]there.

{section: Chorus}
When the [G]roll is called up yonder,
When the roll is called up [D]yonder,
When the [G]roll is called up yonder,
When the [C]roll is [G]called up [D]yonder, I'll be [G]there.

{section: Verse 3}
Let me [G]labour for the Master from the dawn till setting sun,
Let me talk of all His [A7]wondrous love and [D]care;
Then, when [G]all of life is over, and my [C]work on earth is done,
And the [G]roll is called up [D]yonder, I'll be [G]there.

{section: Chorus}
When the [G]roll is called up yonder,
When the roll is called up [D]yonder,
When the [G]roll is called up yonder,
When the [C]roll is [G]called up [D]yonder, I'll be [G]there.`,
    "Words and music: James Milton Black (1856–1938), 1893. Text as in The Canadian Soldiers' Song Book, 1918, No. 162. All three stanzas with chorus; the printed echo dots in the chorus are left out. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/When_the_Roll_is_Called_Up_Yonder",
  ],
  [
    "soldiers-of-christ",
    "Soldiers of Christ, Arise",
    "D",
    96,
    `{section: Verse 1}
[D]Soldiers of Christ! a[A]rise
And [D]put your [G]armor [A]on!
[D]Strong in the strength which [G]God sup[D]plies
Through [G]His e[A]ternal [D]Son;

{section: Verse 2}
[D]Strong in the Lord of [A]hosts,
And [D]in His [G]mighty [A]power:
[D]Who in the strength of [G]Jesus [D]trusts
Is [G]more than [A]conquer[D]or.

{section: Verse 3}
[D]Stand, then, in His great [A]might,
With [D]all His [G]strength en[A]dued;
And [D]take, to arm you [G]for the [D]fight,
The [G]pano[A]ply of [D]God.

{section: Verse 4}
To [D]keep your armor [A]bright
At[D]tend with [G]constant [A]care,
Still [D]walking in your [G]Captain's [D]sight,
And [G]watching [A]unto [D]prayer.

{section: Verse 5}
From [D]strength to strength go [A]on;
Wrestle, and [D]fight, and [G]pray;
Tread [D]all the powers of [G]darkness [D]down,
And [G]win the [A]well-fought [D]day;

{section: Verse 6}
That, [D]having all things [A]done,
And [D]all your [G]conflicts [A]past,
Ye [D]may o'ercome through [G]Christ a[D]lone,
And [G]stand com[A]plete at [D]last.`,
    "Words: Charles Wesley (1707–1788), 1749. Text as in The Canadian Soldiers' Song Book, 1918, No. 158. All six short stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Soldiers_of_Christ_Arise!",
  ],
  [
    "jesus-lover-soul",
    "Jesus, Lover of My Soul",
    "G",
    80,
    `{section: Verse 1}
[G]Jesus, lover [C]of my [G]soul,
Let me to thy [D]bosom [G]fly,
While the nearer [C]waters [G]roll,
While the tempest [D]still is [G]high:
[D]Hide me, O my [G]Saviour, hide,
[D]Till the storm of [G]life be past;
Safe into the [C]haven [G]guide,
O receive my [D]soul at [G]last.

{section: Verse 2}
[G]Other refuge [C]have I [G]none;
Hangs my helpless [D]soul on [G]thee;
Leave, ah, leave me [C]not a[G]lone!
Still support and [D]comfort [G]me:
[D]All my trust on [G]thee is stayed,
[D]All my help from [G]thee I bring;
Cover my de[C]fenceless [G]head
With the shadow [D]of thy [G]wing.

{section: Verse 3}
[G]Plenteous grace with [C]thee is [G]found,
Grace to cover [D]all my [G]sin;
Let the healing [C]streams a[G]bound,
Make and keep me [D]pure with[G]in.
[D]Thou of life the [G]fountain art;
[D]Freely let me [G]take of thee,
Spring thou up with[C]in my [G]heart,
Rise to all e[D]terni[G]ty.`,
    "Words: Charles Wesley (1707–1788), 1740. Music: MARTYN, Simeon B. Marsh (1798–1875), 1834. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920. All three stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Jesus,_Lover_of_My_Soul",
  ],
  [
    "when-i-survey",
    "When I Survey the Wondrous Cross",
    "G",
    72,
    `{section: Verse 1}
When [G]I survey the [C]wondrous [G]cross
On which the Prince of [D]glory died,
My [G]richest gain I [C]count but [G]loss,
And [C]pour con[G]tempt on [D]all my [G]pride.

{section: Verse 2}
For[G]bid it, Lord, that [C]I should [G]boast,
Save in the death of [D]Christ, my God;
All [G]the vain things that [C]charm me [G]most,
I [C]sacri[G]fice them [D]to his [G]blood.

{section: Verse 3}
See, [G]from his head, his [C]hands, his [G]feet,
Sorrow and love flow [D]mingled down!
Did [G]e'er such love and [C]sorrow [G]meet,
Or [C]thorns com[G]pose so [D]rich a [G]crown?

{section: Verse 4}
Were [G]the whole realm of [C]nature [G]mine,
That were a present [D]far too small;
Love [G]so amazing, [C]so di[G]vine,
De[C]mands my [G]soul, my [D]life, my [G]all.`,
    "Words: Isaac Watts (1674–1748), 1707. Music: HAMBURG, Lowell Mason (1792–1872), 1824. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920. All four stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/When_I_Survey_the_Wondrous_Cross",
  ],
  [
    "pass-me-not",
    "Pass Me Not, O Gentle Saviour",
    "G",
    80,
    `{section: Verse 1}
Pass me [G]not, O gentle [C]Saviour,
[G]Hear my humble [D]cry;
While on [G]others thou art [C]smiling,
[G]Do not [D]pass me [G]by.

{section: Refrain}
[D]Saviour, [G]Saviour,
[C]Hear my humble [G]cry;
While on others thou art [C]calling,
[G]Do not [D]pass me [G]by.

{section: Verse 2}
Let me [G]at thy throne of [C]mercy
[G]Find a sweet re[D]lief;
Kneeling [G]there in deep con[C]trition,
[G]Help my [D]unbe[G]lief.

{section: Refrain}
[D]Saviour, [G]Saviour,
[C]Hear my humble [G]cry;
While on others thou art [C]calling,
[G]Do not [D]pass me [G]by.

{section: Verse 3}
Trusting [G]only in thy [C]merit,
[G]Would I seek thy [D]face;
Heal my [G]wounded, broken [C]spirit,
[G]Save me [D]by thy [G]grace.

{section: Refrain}
[D]Saviour, [G]Saviour,
[C]Hear my humble [G]cry;
While on others thou art [C]calling,
[G]Do not [D]pass me [G]by.

{section: Verse 4}
Thou the [G]Spring of all my [C]comfort,
[G]More than life to [D]me,
Whom have [G]I on earth be[C]side thee?
[G]Whom in [D]heaven but [G]thee?

{section: Refrain}
[D]Saviour, [G]Saviour,
[C]Hear my humble [G]cry;
While on others thou art [C]calling,
[G]Do not [D]pass me [G]by.`,
    "Words: Fanny J. Crosby (1820–1915), 1868. Music: PASS ME NOT, William H. Doane (1832–1915), 1868. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920, No. 194. All four stanzas with refrain. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Pass_Me_Not,_O_Gentle_Saviour",
  ],
  [
    "love-divine",
    "Love Divine, All Loves Excelling",
    "G",
    84,
    `{section: Verse 1}
[G]Love divine, all [C]love ex[G]celling,
Joy of heaven, to [A7]earth come [D]down;
[G]Fix in us thy [C]humble [G]dwelling,
All thy faithful [D]mercies [G]crown:
[Em]Jesus, thou art [Bm]all com[Em]passion,
[C]Pure, un[G]bounded [D]love thou art;
[G]Visit us with [C]thy sal[G]vation,
Enter [D]every trembling [G]heart.

{section: Verse 2}
[G]Breathe, O breathe thy [C]loving [G]Spirit
Into every [A7]troubled [D]breast;
[G]Let us all in [C]thee in[G]herit,
Let us find the [D]promised [G]rest;
[Em]Take away the [Bm]love of [Em]sinning;
[C]Alpha [G]and O[D]mega be;
[G]End of faith, as [C]its be[G]ginning,
Set our [D]hearts at liber[G]ty.

{section: Verse 3}
[G]Come, Almighty [C]to de[G]liver,
Let us all thy [A7]life re[D]ceive;
[G]Suddenly re[C]turn, and [G]never,
Never more thy [D]temples [G]leave.
[Em]Thee we would be [Bm]always [Em]blessing,
[C]Serve thee [G]as thy [D]hosts above,
[G]Pray, and praise thee [C]without [G]ceasing,
Glory [D]in thy perfect [G]love.

{section: Verse 4}
[G]Finish, then, thy [C]new cre[G]ation;
Pure and spotless [A7]let us [D]be:
[G]Let us see thy [C]great sal[G]vation
Perfectly re[D]stored in [G]thee;
[Em]Changed from glory [Bm]into [Em]glory
[C]Till in [G]heaven we [D]take our place,
[G]Till we cast our [C]crown be[G]fore thee,
Lost in [D]wonder, love and [G]praise.`,
    'Words: Charles Wesley (1707–1788), 1747. Music: BEECHER, John Zundel (1815–1882), 1870. Text as in The Army and Navy Hymnal, ed. Henry Augustine Smith, 1920 (printed there as "Love Divine, All Love Excelling"). All four stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Army_and_Navy_Hymnal/Hymns/Love_Divine,_All_Love_Excelling',
  ],
  [
    "for-me-my-gal",
    "For Me and My Gal",
    "C",
    120,
    `{section: Chorus}
The [C]bells are ringing for [A7]me and my gal,
The [D7]birds are singing for [G7]me and my gal,
Ev'ry[C]body's been [C7]knowing,
To a [F]wedding they're [Fm]going,
And for [C]weeks they've been [A7]sewing,
Ev'ry [D7]Susie and [G7]Sal,
They're [C]congregating for [A7]me and my gal,
The [D7]Parson's waiting for [G7]me and my gal,
And [C]sometime, I'm goin' to [E7]build a little [Am]home for two,
For [D7]three or four, or [G7]more;
In [C]Loveland, for [G7]me and my [C]gal.`,
    "Words: Edgar Leslie (1885–1976) and E. Ray Goetz (1886–1954). Music: George W. Meyer (1884–1959), 1917. Chorus only, as printed in The Canadian Soldiers' Song Book, 1918, No. 28. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/For_Me_and_My_Gal",
  ],
  [
    "good-bye-ee",
    "Good-Bye-Ee!",
    "G",
    112,
    `{section: Chorus}
[G]Good-bye-ee! Good-bye-ee!
Wipe the [D7]tear, baby dear, from your [G]eye-ee,
Tho' it's [C]hard to part, I [G]know,
I'll be [A7]tickled to death to [D7]go.
Don't [G]cry-ee! Don't sigh-ee!
There's a [D7]silver lining in the [G]sky-ee,
Bon[C]soir, old thing! [G]Cheerio! Chin-[E7]chin!
[A7]Nah-poo! Too-dle-[D7]oo! Good-[G]bye-ee! Good-bye-ee.`,
    "Words and music: R. P. Weston (1878–1936) and Bert Lee (1880–1946), 1917. Chorus only, as printed in The Canadian Soldiers' Song Book, 1918, No. 72. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Good-Bye-Ee!",
  ],
  [
    "roses-picardy",
    "Roses of Picardy",
    "D",
    84,
    `{section: Verse 1}
She is [D]watching by the poplars, [A]Colinette with the sea-blue [D]eyes,
She is [D]watching and longing and [G]waiting, Where the [E7]long white roadway [A]lies,
And a [D]song stirs in the [D7]silence, As the [G]wind in the boughs a[E7]bove,
She [D]listens and starts and [B7]trembles, 'Tis the [E7]first little [A7]song of love.

{section: Chorus}
[D]Roses are shining in [G]Picardy,
In the [A7]hush of the silver [D]dew,
Roses are flow'ring in [B7]Picardy,
But there's [E7]never a rose like [A7]you!
And the [D]roses will die with the [G]summer-time,
And our [D]roads may be [B7]far apart,
But there's [Em]one rose that dies not in [G]Picardy,
'Tis the [D]rose that I [A7]keep in my [D]heart!

{section: Verse 2}
And the [D]years fly on for ever, [A]Till the shadows veil their [D]skies,
But he [D]loves to hold her little [G]hands, And [E7]look in her sea-blue [A]eyes.
And she [D]sees the road by the [D7]poplars, Where they [G]met in the bygone [E7]years,
For the [D]first little song of the [B7]roses Is the [E7]last little [A7]song she hears.

{section: Chorus}
[D]Roses are shining in [G]Picardy,
In the [A7]hush of the silver [D]dew,
Roses are flow'ring in [B7]Picardy,
But there's [E7]never a rose like [A7]you!
And the [D]roses will die with the [G]summer-time,
And our [D]roads may be [B7]far apart,
But there's [Em]one rose that dies not in [G]Picardy,
'Tis the [D]rose that I [A7]keep in my [D]heart!`,
    'Words: Frederic E. Weatherly (1848–1929). Music: Haydn Wood (1882–1959), 1916. Both verses and chorus as printed in The Canadian Soldiers\' Song Book, 1918, No. 50; the printing\'s "She listen" corrected to "She listens". Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Roses_of_Picardy',
  ],
  [
    "moonlight-bay",
    "On Moonlight Bay",
    "C",
    104,
    `{section: Chorus}
We were [C]sailing along on [G7]Moonlight [C]Bay,
We could [G7]hear the voices [C]ringing,
They seem to [D7]say, [G7]
"You have [C]stolen her [C7]heart, now [F]don't go [Fm]'way,"
As we [C]sang Love's Old Sweet [G7]Song on Moonlight [C]Bay.`,
    'Words: Edward Madden (1878–1952). Music: Percy Wenrich (1880–1952), 1912. Chorus only, as printed (as "Moonlight Bay") in The Canadian Soldiers\' Song Book, 1918, No. 66. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Moonlight_Bay',
  ],
  [
    "wild-irish-rose",
    "My Wild Irish Rose",
    "G",
    100,
    `{section: Chorus}
My wild [G]Irish Rose,
The [G]sweetest flower that [D7]grows.
You may [D7]search everywhere,
But none can com[G]pare
With my [A7]wild Irish [D7]Rose.
My wild [G]Irish Rose,
The [G]dearest flower that [C]blows,
And some [C]day, for my [A7]sake,
She may [G]let me [E7]take
The [A7]bloom from my [D7]wild Irish [G]Rose.`,
    "Words and music: Chauncey Olcott (1858–1932), 1899, from A Romance of Athlone. Chorus only, as printed in The Canadian Soldiers' Song Book, 1918, No. 88. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/My_Wild_Irish_Rose",
  ],
  [
    "river-shannon",
    "Where the River Shannon Flows",
    "C",
    96,
    `{section: Chorus}
Where dear old [C]Shannon's flowing,
Where the three-leaved [G7]Shamrock grows,
Where my heart is, [G7]I am going,
To my little [C]Irish rose.
And the moment [C7]that I meet her,
With a hug and [F]kiss I'll greet her,
For there's [C]not a colleen [A7]sweeter,
[D7]Where the river [G7]Shannon [C]flows.`,
    "Words and music: James I. Russell, 1905. Chorus only, as printed in The Canadian Soldiers' Song Book, 1918, No. 91. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Where_the_River_Shannon_Flows",
  ],
  [
    "mother-machree",
    "Mother Machree",
    "C",
    72,
    `{section: Chorus}
Sure I [C]love the dear silver that [F]shines in your [C]hair,
And the [E7]brow that's all furrowed, and [Am]wrinkled with [D7]care,
I [C]kiss the dear [C7]fingers, so [F]toil-worn for [D7]me,
Oh! [C]God bless you and [G7]keep you, Mother Ma[C]chree!`,
    "Words: Rida Johnson Young (1875–1926). Music: Chauncey Olcott (1858–1932) and Ernest R. Ball (1878–1927), 1910, from Barry of Ballymore. Chorus only, as printed in The Canadian Soldiers' Song Book, 1918, No. 94. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Mother_Machree",
  ],
  [
    "killarney",
    "Killarney",
    "G",
    90,
    `{section: Verse}
By Kil[G]larney's lakes and fells,
Em'rald [D]isles and winding [G]bays,
Mountain [G]paths and woodland [C]dells,
Mem'ry [G]ever [D]fondly [G]strays.
Bounteous [Em]nature loves all [Bm]lands,
Beauty [C]wanders every[G]where,
Footprints [Em]leaves on many [Am]strands,
But her [D]home is surely [D7]there.

{section: Chorus}
Angels [G]fold their wings and [C]rest,
In that [G]Eden [D]of the [G]West,
Beauty's [C]home, Kil[G]larney,
Ever [D]fair Kil[G]larney.`,
    "Words: Edmund O'Rourke (Edmund Falconer, 1814–1879). Music: Michael William Balfe (1808–1870), 1862. Verse and chorus as printed in The Canadian Soldiers' Song Book, 1918, No. 87. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Killarney",
  ],
  [
    "mary-of-argyle",
    "Mary of Argyle",
    "G",
    84,
    `{section: Verse 1}
I have [G]heard the mavis singing
His love song [D]to the [G]morn;
I have seen the dewdrops [C]clinging
To the [G]rose just [D]newly [G]born;
But a [G]sweeter song has [C]cheered me
At the [G]ev'ning gentle [D]close,
And I've [G]seen an eye still [C]brighter
Than the [G]dewdrop [D]on the [G]rose;
'Twas thy [Em]voice, my gentle [Bm]Mary,
And thine [C]artless winning [D]smile,
That made [G]this world an [C]Eden,
Bonnie [G]Mary [D]of Ar[G]gyle.

{section: Verse 2}
Tho' thy [G]voice may lose its sweetness,
And thine eye its [D]bright[G]ness too,
Tho' thy step may lose its [C]fleetness,
And thy [G]hair its [D]sunny [G]hue,
Still to [G]me thou wilt be [C]dearer
Than all the [G]world shall [D]own;
I have [G]loved thee for thy [C]beauty,
But not [G]for that a[D]lone[G].
I have [Em]watch'd thy heart, dear [Bm]Mary,
And its [C]goodness was the [D]wile
That has [G]made thee mine for [C]ever,
Bonnie [G]Mary [D]of Ar[G]gyle.`,
    'Words: Charles Jefferys (1807–1865). Music: Sidney Nelson (1800–1862), c. 1850. Both verses as printed in The Canadian Soldiers\' Song Book, 1918, No. 106; the printing\'s "they voice" corrected to "thy voice". Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/Mary_of_Argyle',
  ],
  [
    "scots-wha-hae",
    "Scots Wha Hae",
    "G",
    88,
    `{section: Verse 1}
[G]Scots, wha ha'e wi' [C]Wallace [G]bled!
[G]Scots, wham Bruce has [D]aften led!
[G]Welcome to your [C]gory [G]bed,
[Em]Or to [D]victo[G]rie!
[G]Now's the day, and [C]now's the [G]hour:
[G]See the front of [D]battle lour:
[G]See approach proud [C]Edward's [G]power—
[Em]Chains and [D]slave[G]rie!

{section: Verse 2}
[G]Wha will be a [C]traitor [G]knave?
[G]Wha will fill a [D]coward's grave?
[G]Wha sae base as [C]be a [G]slave?
[Em]Let him [D]turn and [G]flee!
[G]Wha, for Scotland's [C]king and [G]law,
[G]Freedom's sword will [D]strongly draw,
[G]Freeman stand, or [C]freeman [G]fa',
[Em]Let him [D]follow [G]me!

{section: Verse 3}
[G]By oppression's [C]woes and [G]pains,
[G]By your sons in [D]servile chains,
[G]We will drain our [C]dearest [G]veins,
[Em]But they [D]shall be [G]free.
[G]Lay the proud u[C]surpers [G]low!
[G]Tyrants fall in [D]every foe!
[G]Liberty's in [C]every [G]blow!
[Em]Let us [D]do or [G]die!`,
    'Words: Robert Burns (1759–1796), 1793, to the old tune Hey Tuttie Tatie. Text as printed (as "Bruce\'s Address") in The Book of Scottish Song, ed. Alexander Whitelaw, 1843. All three double stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Bruce%27s_Address',
  ],
  [
    "ae-fond-kiss",
    "Ae Fond Kiss",
    "G",
    76,
    `{section: Verse 1}
[G]Ae fond kiss, and [C]then we [G]sever;
[Em]Ae fare[C]well, a[D]las! for ever!
[G]Deep in heart-wrung [C]tears I'll [G]pledge thee,
[Em]Warring [C]sighs and [D]groans I'll [G]wage thee.
[G]Who shall say that [C]fortune [G]grieves him
[Em]While the [C]star of [D]hope she leaves him?
[G]Me, nae cheerfu' [C]twinkle [G]lights me;
[Em]Dark de[C]spair a[D]round be[G]nights me.

{section: Verse 2}
[G]I'll ne'er blame my [C]partial [G]fancy,
[Em]Naething [C]could re[D]sist my Nancy;
[G]But to see her, [C]was to [G]love her;
[Em]Love but [C]her, and [D]love for [G]ever.
[G]Had we never [C]loved sae [G]kindly,
[Em]Had we [C]never [D]loved sae blindly,
[G]Never met— or [C]never [G]parted,
[Em]We had [C]ne'er been [D]broken-[G]hearted.

{section: Verse 3}
[G]Fare thee weel, thou [C]first and [G]fairest!
[Em]Fare thee [C]weel, thou [D]best and dearest!
[G]Thine be ilka [C]joy and [G]treasure,
[Em]Peace, en[C]joyment, [D]love, and [G]pleasure!
[G]Ae fond kiss, and [C]then we [G]sever;
[Em]Ae fare[C]well, a[D]las! for ever!
[G]Deep in heart-wrung [C]tears I'll [G]pledge thee,
[Em]Warring [C]sighs and [D]groans I'll [G]wage thee.`,
    "Words: Robert Burns (1759–1796), 1791, to the old Highland air Rory Dall's Port. Text as printed in The Book of Scottish Song, ed. Alexander Whitelaw, 1843. All three stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Ae_fond_kiss",
  ],
  [
    "heart-in-highlands",
    "My Heart's in the Highlands",
    "Em",
    92,
    `{section: Verse 1}
My [Em]heart's in the Highlands, my [D]heart is not here;
My [Em]heart's in the Highlands, a-[B7]chasing the deer;
[Em]Chasing the wild deer, and [D]following the roe;
My [Em]heart's in the Highlands, [B7]wherever I [Em]go.
[G]Farewell to the Highlands, [D]farewell to the north,
The [G]birth-place of valour, the [B7]country of worth;
Wher[Em]ever I wander, wher[D]ever I rove,
The [Em]hills of the Highlands for [B7]ever I [Em]love.

{section: Verse 2}
[G]Farewell to the mountains high [D]cover'd with snow;
Fare[G]well to the straths and green [B7]valleys below,
Fare[Em]well to the forests and [D]wild-hanging woods;
Fare[Em]well to the torrents and [B7]loud-pouring [Em]floods.
My [Em]heart's in the Highlands, my [D]heart is not here;
My [Em]heart's in the Highlands, a-[B7]chasing the deer;
[Em]Chasing the wild deer, and [D]following the roe,
My [Em]heart's in the Highlands, [B7]wherever I [Em]go.`,
    "Words: Robert Burns (1759–1796), 1789; the first four lines from an older stall ballad. Text as printed in The Book of Scottish Song, ed. Alexander Whitelaw, 1843. Both stanzas of that printing. Source: https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/My_heart%27s_in_the_Highlands",
  ],
  [
    "john-peel",
    "John Peel",
    "G",
    112,
    `{section: Verse 1}
D'ye [G]ken John Peel, with his [C]coat so gay?
D'ye [G]ken John Peel at the [D]break of the day?
D'ye [G]ken John Peel, when he's [C]far, far away,
With his [G]hounds and his [D]horn in the [G]morning?

{section: Chorus}
For the [G]sound of his horn brought me [C]from my bed,
And the [G]cry of the hounds which he [D]oft-times led,
Peel's [G]view-hol-loo would a[C]waken the dead,
Or his [G]fox from his [D]lair in the [G]morning.

{section: Verse 2}
Yes, I [G]ken John Peel, and [C]Ruby too,
Ranter and [G]Ringwood, Bellman and [D]True,
From a [G]find to a check, from a [C]check to a view,
From a [G]view to a [D]death in the [G]morning.

{section: Chorus}
For the [G]sound of his horn brought me [C]from my bed,
And the [G]cry of the hounds which he [D]oft-times led,
Peel's [G]view-hol-loo would a[C]waken the dead,
Or his [G]fox from his [D]lair in the [G]morning.

{section: Verse 3}
Then [G]here's to John Peel, from my [C]heart and soul,
Let's [G]drink to his health, let's [D]finish the bowl,
We'll [G]follow John Peel thro' [C]fair, thro' foul,
If we [G]want a good [D]hunt in the [G]morning.

{section: Chorus}
For the [G]sound of his horn brought me [C]from my bed,
And the [G]cry of the hounds which he [D]oft-times led,
Peel's [G]view-hol-loo would a[C]waken the dead,
Or his [G]fox from his [D]lair in the [G]morning.

{section: Verse 4}
D'ye [G]ken John Peel, with his [C]coat so gay,
He [G]lived at Troutbeck [D]once on a day,
Now [G]he has gone far, [C]far away,
We shall [G]ne'er hear his [D]voice in the [G]morning.

{section: Chorus}
For the [G]sound of his horn brought me [C]from my bed,
And the [G]cry of the hounds which he [D]oft-times led,
Peel's [G]view-hol-loo would a[C]waken the dead,
Or his [G]fox from his [D]lair in the [G]morning.`,
    'Words: John Woodcock Graves (1795–1886), c. 1824, to a Cumberland folk tune. Text as printed (as "John Peel") in The Canadian Soldiers\' Song Book, 1918, No. 84. All four verses with chorus. Source: https://en.wikisource.org/wiki/The_Canadian_Soldiers%27_Song_Book/John_Peel',
  ],
  [
    "cowboys-dream",
    "The Cowboy's Dream",
    "G",
    100,
    `{section: Verse 1}
Last [G]night as I lay on the [C]prairie,
And [G]looked at the stars in the [D]sky,
I [G]wondered if ever a [C]cowboy
Would [G]drift to [D]that sweet by and [G]by.

{section: Chorus}
[G]Roll on, [C]roll on;
[D]Roll on, little dogies, roll [G]on, roll on,
[G]Roll on, [C]roll on;
[D]Roll on, little [D7]dogies, roll [G]on.

{section: Verse 2}
The [G]road to that bright, happy [C]region
Is a [G]dim, narrow trail, so they [D]say;
But the [G]broad one that leads to per[C]dition
Is [G]posted and [D]blazed all the [G]way.

{section: Verse 3}
They [G]say there will be a great [C]round-up,
And [G]cowboys, like dogies, will [D]stand,
To be [G]marked by the Riders of [C]Judgment
Who are [G]posted and [D]know every [G]brand.

{section: Verse 4}
I [G]know there's many a stray [C]cowboy
Who'll be [G]lost at the great, final [D]sale,
When he [G]might have gone in the green [C]pastures
Had he [G]known of the [D]dim, narrow [G]trail.

{section: Chorus}
[G]Roll on, [C]roll on;
[D]Roll on, little dogies, roll [G]on, roll on,
[G]Roll on, [C]roll on;
[D]Roll on, little [D7]dogies, roll [G]on.`,
    "Words: traditional American cowboy song, sung to the air of My Bonnie Lies Over the Ocean; as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1–4 of 9, with the printed chorus repeated at the end. Source: https://archive.org/download/cowboysongsother00loma/cowboysongsother00loma_djvu.txt ; https://aleph.pglaf.org/2/1/3/0/21300/21300.txt",
  ],
  [
    "jesse-james",
    "Jesse James",
    "G",
    112,
    `{section: Verse 1}
[G]Jesse James was a lad that [C]killed a-many a [G]man;
He robbed the [D]Danville train.
But that [G]dirty little coward that [C]shot Mr. [G]Howard
Has [D]laid poor Jesse in his [G]grave.

{section: Chorus}
Poor [G]Jesse had a wife to [C]mourn for his [G]life,
Three children, they were [D]brave.
But that [G]dirty little coward that [C]shot Mr. [G]Howard
Has [D]laid poor Jesse in his [G]grave.

{section: Verse 2}
It was [G]Robert Ford, that [C]dirty little [G]coward,
I wonder how he does [D]feel,
For he [G]ate of Jesse's bread and he [C]slept in Jesse's [G]bed,
Then [D]laid poor Jesse in his [G]grave.

{section: Verse 3}
[G]Jesse was a man, a [C]friend to the [G]poor,
He never would see a man suffer [D]pain;
And [G]with his brother Frank he [C]robbed the Chicago [G]bank,
And [D]stopped the Glendale [G]train.

{section: Chorus}
Poor [G]Jesse had a wife to [C]mourn for his [G]life,
Three children, they were [D]brave.
But that [G]dirty little coward that [C]shot Mr. [G]Howard
Has [D]laid poor Jesse in his [G]grave.

{section: Verse 4}
It was on [G]Saturday night, Jesse [C]was at [G]home
Talking with his family [D]brave,
Robert [G]Ford came along like a [C]thief in the [G]night
And [D]laid poor Jesse in his [G]grave.

{section: Verse 5}
This [G]song was made by [C]Billy Ga[G]shade,
As soon as the news did ar[D]rive;
He said there [G]was no man with the [C]law in his [G]hand
Who could [D]take Jesse James when a[G]live.

{section: Chorus}
Poor [G]Jesse had a wife to [C]mourn for his [G]life,
Three children, they were [D]brave.
But that [G]dirty little coward that [C]shot Mr. [G]Howard
Has [D]laid poor Jesse in his [G]grave.`,
    "Words: traditional American ballad, after the death of Jesse James in 1882 (credited in the song to Billy Gashade); as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1, 3, 4, 8 and 11 of 11, with the indented second stanza used as the chorus. Source: https://archive.org/download/cowboysongsother00loma/cowboysongsother00loma_djvu.txt ; https://aleph.pglaf.org/2/1/3/0/21300/21300.txt",
  ],
  [
    "night-herding-song",
    "Night-Herding Song",
    "D",
    72,
    `{section: Verse 1}
Oh, [D]slow up, dogies, quit your [G]roving round,
You have [D]wandered and tramped all [A]over the ground;
Oh, [D]graze along, dogies, and [G]feed kinda slow,
And [D]don't forever [A]be on the go,—
Oh, [D]move slow, [A]dogies, move [D]slow.
[D]Hi-oo, [G]hi-oo, [A]oo-[D]oo.

{section: Verse 2}
I have [D]circle-herded, trail-herded, night-herded, and [G]cross-herded, too,
But to [D]keep you together, that's [A]what I can't do;
My [D]horse is leg weary and [G]I'm awful tired,
But if [D]I let you get away I'm [A]sure to get fired,—
[D]Bunch up, little [A]dogies, bunch [D]up.
[D]Hi-oo, [G]hi-oo, [A]oo-[D]oo.

{section: Verse 3}
O [D]say, little dogies, when you [G]goin' to lay down
And [D]quit this forever [A]siftin' around?
My [D]limbs are weary, my [G]seat is sore;
Oh, [D]lay down, dogies, like [A]you've laid before,—
[D]Lay down, little [A]dogies, lay [D]down.
[D]Hi-oo, [G]hi-oo, [A]oo-[D]oo.

{section: Verse 4}
Oh, [D]lay still, dogies, since you [G]have laid down,
Stretch a[D]way out on the [A]big open ground;
Snore [D]loud, little dogies, and [G]drown the wild sound
That will [D]all go away when the [A]day rolls round,—
[D]Lay still, little [A]dogies, lay [D]still.
[D]Hi-oo, [G]hi-oo, [A]oo-[D]oo.`,
    "Words: Harry Stephens, as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. All four stanzas. Source: https://archive.org/download/cowboysongsother00loma/cowboysongsother00loma_djvu.txt ; https://aleph.pglaf.org/2/1/3/0/21300/21300.txt",
  ],
  [
    "old-paint",
    "Goodbye, Old Paint",
    "G",
    96,
    `{section: Refrain}
Good[G]bye, Old Paint, I'm a-[C]leavin' Chey[G]enne,
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.

{section: Verses}
My [G]foot in the stirrup, my [C]pony won't [G]stand;
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.
I'm a-[G]leavin' Cheyenne, I'm [C]off for Mon[G]tan';
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.
I'm a [G]ridin' Old Paint, I'm a-[C]leadin' old [G]Fan;
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.
With my [G]feet in the stirrups, my [C]bridle in my [G]hand;
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.
Old [G]Paint's a good pony, he [C]paces when he [G]can;
Good[G]bye, little Annie, I'm [D]off for Chey[G]enne.

{section: Verses}
Oh, [G]hitch up your horses and [C]feed 'em some [G]hay,
And [G]seat yourself by me so [D]long as you [G]stay.
My [G]horses ain't hungry, they'll [C]not eat your [G]hay;
My [G]wagon is loaded and [D]rolling a[G]way.
My [G]foot in my stirrup, my [C]reins in my [G]hand;
Good-[G]morning, young lady, my [D]horses won't [G]stand.

{section: Refrain}
Good[G]bye, Old Paint, I'm a-[C]leavin' Chey[G]enne,
Good[G]bye, Old Paint, I'm a-[D]leavin' Chey[G]enne.`,
    'Words: traditional American cowboy dance song, sung to waltz time at the end of a cowboy ball; as printed (as "Old Paint") in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, new edition with additions, 1916. All verses of that printing. Source: https://aleph.pglaf.org/2/1/3/0/21300/21300.txt',
  ],
  [
    "sod-shanty",
    "The Little Old Sod Shanty",
    "G",
    108,
    `{section: Verse 1}
I am [G]looking rather seedy now while [C]holding down my [G]claim,
And my victuals are not [A7]always served the [D7]best;
And the [G]mice play shyly round me as I [C]nestle down to [G]rest
In my [G]little old sod [D7]shanty on my [G]claim.

{section: Chorus}
The [G]hinges are of leather and the [C]windows have no [G]glass,
While the board roof lets the [A7]howling blizzards [D7]in,
And I [G]hear the hungry coyote as he [C]slinks up through the [G]grass
Round the [G]little old sod [D7]shanty on my [G]claim.

{section: Verse 2}
Yet, I [G]rather like the novelty of [C]living in this [G]way,
Though my bill of fare is [A7]always rather [D7]tame,
But I'm [G]happy as a clam on the [C]land of Uncle [G]Sam
In the [G]little old sod [D7]shanty on my [G]claim.

{section: Verse 3}
But when I [G]left my Eastern home, a [C]bachelor so [G]gay,
To try and win my [A7]way to wealth and [D7]fame,
I [G]little thought I'd come down to [C]burning twisted [G]hay
In the [G]little old sod [D7]shanty on my [G]claim.

{section: Chorus}
The [G]hinges are of leather and the [C]windows have no [G]glass,
While the board roof lets the [A7]howling blizzards [D7]in,
And I [G]hear the hungry coyote as he [C]slinks up through the [G]grass
Round the [G]little old sod [D7]shanty on my [G]claim.

{section: Verse 4}
Still, I [G]wish that some kind-hearted girl would [C]pity on me [G]take
And relieve me from the [A7]mess that I am [D7]in;
The [G]angel, how I'd bless her if [C]this her home she'd [G]make
In the [G]little old sod [D7]shanty on my [G]claim.

{section: Verse 5}
And we [G]would make our fortunes on the [C]prairies of the [G]West,
Just as happy as two [A7]lovers we'd re[D7]main;
We'd for[G]get the trials and troubles we en[C]dured at the [G]first
In the [G]little old sod [D7]shanty on my [G]claim.

{section: Chorus}
The [G]hinges are of leather and the [C]windows have no [G]glass,
While the board roof lets the [A7]howling blizzards [D7]in,
And I [G]hear the hungry coyote as he [C]slinks up through the [G]grass
Round the [G]little old sod [D7]shanty on my [G]claim.`,
    'Words: American homesteader song of the 1880s, as printed in John A. Lomax (1867–1948), Cowboy Songs and Other Frontier Ballads, 1910. Stanzas 1, 3, 4, 6 and 7 of 9, with the indented second stanza used as the chorus; "cayote" modernised to "coyote". Source: https://archive.org/download/cowboysongsother00loma/cowboysongsother00loma_djvu.txt ; https://aleph.pglaf.org/2/1/3/0/21300/21300.txt',
  ],
  [
    "golden-vanity",
    "The Golden Vanity",
    "Em",
    100,
    `{section: Verse 1}
There [Em]was a little ship in the [D]South Amerikee,
That [Em]went by the name of the [G]Weeping Willow [D]Tree,
As she [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 2}
There [Em]was another ship in the [D]North Amerikee,
She [Em]went by the name of the [G]Golden Silver[D]ee,
As she [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 3}
O [Em]captain, O captain, what'll [D]you give to me,
If I'll [Em]go and sink the ship of the [G]Weeping Willow [D]Tree,
As she [Em]sailed upon the [D]low-de-lands [Em]deep?

{section: Verse 4}
I will [Em]give you gold and I'll [D]give to you a fee,
Give to [Em]you my daughter and [G]married you shall [D]be,
As we [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 5}
He [Em]bent to his breast and a[D]way swum he,
He swum and he [Em]sunk the ship of the [G]Weeping Willow [D]Tree,
As they [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 6}
He [Em]bent to his breast and [D]back swum he,
Back [Em]to the ship of the [G]Golden Silver[D]ee,
As they [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 7}
O [Em]captain, O captain, pray [D]take me on my board,
For [Em]I have been just as [G]good as my [D]word,
I [Em]sunk her in the [D]low-de-lands [Em]deep.

{section: Verse 8}
I [Em]know that you've been just as [D]good as your word,
But [Em]never more will I [G]take you on [D]board,
As we [Em]sailed upon the [D]low-de-lands [Em]deep.

{section: Verse 9}
If it [Em]wasn't for the love that I [D]have for your girl,
I'd [Em]do unto you as I [G]did unto [D]them,
I'd [Em]sink you in the [D]low-de-lands [Em]deep.

{section: Verse 10}
But he [Em]turned upon his back and [D]down went he,
Down, [Em]down, down to the [G]bottom of the [D]sea,
As they [Em]sailed upon the [D]low-de-lands [Em]deep.`,
    "Words: traditional ballad (Child 286), sung by Mrs. Jane Gentry, Hot Springs, N.C., 1916; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (No. 35, version A). All ten verses; verse 1 checked against the page scan. Source: https://archive.org/details/englishfolksongs00camp/page/142 ; https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "fair-tender-ladies",
    "Come All You Fair and Tender Ladies",
    "G",
    88,
    `{section: Verse 1}
O don't you re[G]member on yon green [C]mountain,
Where I and [G]you first fell in [D]love,
Where the little [G]birds was sweetly [C]singing,
And even, [G]too, the [D]little [G]doves?

{section: Verse 2}
Come all ye [G]fair and tender [C]ladies,
Be careful [G]how you court young [D]men;
They're like a [G]star of a summer's [C]morning,
They'll first ap[G]pear and [D]then they're [G]gone.

{section: Verse 3}
They'll tell to [G]you some pleasing [C]story,
They'll declare to [G]you they are your [D]own;
Straightway they'll [G]go and court some [C]other
And leave you [G]here in [D]tears to [G]mourn.

{section: Verse 4}
I wish I [G]were a little [C]swallow
And I had [G]wings and I could [D]fly;
Straight after my [G]true love I would [C]follow,
When they'd be [G]talking [D]I'd be [G]by.

{section: Verse 5}
But I am [G]no little [C]swallow,
I have no [G]wings, nor I can't [D]fly,
And after my [G]true love I can't [C]follow,
And when they're [G]talking I'll [D]set and [G]cry.`,
    "Words: traditional Appalachian song, sung by Mrs. Rosie Hensley, Carmen, N.C., 1916; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (No. 65, version A). Verses 1–5; the fragmentary sixth verse is left out. Source: https://archive.org/details/englishfolksongs00camp/page/220 ; https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "lord-lovel",
    "Lord Lovel",
    "D",
    96,
    `{section: Verse 1}
Lord [D]Lovel was at his [G]gate-side,
A-[D]currying his milk-white [A]steed;
Miss [D]Nancy Bell come [G]riding by,
A-[D]wishing Lord Lovel good [A]speed, good [D]speed,
A-[G]wishing Lord [A]Lovel good [D]speed.

{section: Verse 2}
Where are you [D]going, Lord Lovel? she [G]says,
Where [D]are you going? says [A]she.
I'm [D]going to ride my [G]milk-white steed
Some [D]foreign country to [A]see, to [D]see,
Some [G]foreign [A]country to [D]see.

{section: Verse 3}
How long will you [D]be gone, Lord Lovel? she [G]says,
How [D]long will you be gone? says [A]she.
One [D]year, or two, or [G]two, or three,
Then [D]'turn to my Lady Nan[A]cy, Nan[D]cy,
Then [G]'turn to my [A]Lady Nan[D]cy.

{section: Verse 4}
He had not been gone but [D]one year and one [G]day,
Strange [D]thoughts rolled through his [A]mind
A[D]bout his Lady Nan[A]cy, Nan[D]cy,
A[G]bout his [A]Lady Nan[D]cy.

{section: Verse 5}
And [D]so he mounted his [G]milk-white steed
And [D]rode to London [A]town,
And [D]there he heard the [G]death-bells ringing
And the [D]people a-mourning all [A]round, all [D]round,
And the [G]people a-[A]mourning all [D]round.

{section: Verse 6}
Who is [D]dead? Lord Lovel he [G]said,
Who [D]is dead? says [A]he.
Miss [D]Nancy Bell from [G]London town
That is [D]called your Lady Nan[A]cy, Nan[D]cy,
That is [G]called your [A]Lady Nan[D]cy.

{section: Verse 7}
Go open her [D]coffin, Lord Lovel he [G]said,
Pull [D]down her shroud, says [A]he,
And [D]let me kiss her [G]cold, cold lips—
And the [D]tears come trinkling [A]down, [D]down,
And the [G]tears come [A]trinkling [D]down.

{section: Verse 8}
Go dig my [D]grave, Lord Lovel he [G]said,
Go [D]dig my grave, says [A]he,
For I [D]have no longer in this [G]world to stay
For the [D]loss of my Lady Nan[A]cy, Nan[D]cy,
For the [G]loss of my [A]Lady Nan[D]cy.`,
    "Words: traditional ballad (Child 75), sung by Mrs. Mary Sands, Allanstand, N.C., 1916; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (No. 18). All eight verses; the last line of each is repeated as in the printed tune for verse 1. Source: https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "three-blind-mice",
    "Three Blind Mice",
    "G",
    120,
    `{section: Round}
[G]Three blind [D]mice, [G]
[G]See how they [D]run! [G]
They [G]all ran after the [D]farmer's wife,
Who [G]cut off their tails with a [D]carving knife;
Did [G]ever you hear such a [D]thing in your life?
[G]Three blind [D]mice. [G]`,
    "Traditional English round, first printed in Thomas Ravenscroft's Deuteromelia, 1609. Text as printed in The Baby's Opera, illustrated by Walter Crane (1845–1915) and engraved by Edmund Evans, 1900 edition. Sing as a round: each voice enters as the previous one reaches the second line. Source: https://en.wikisource.org/wiki/The_Baby%27s_Opera_(1900)/Three_Blind_Mice",
  ],
  [
    "frog-courting",
    "A Frog Went A-Courting",
    "G",
    112,
    `{section: Verse 1}
The [G]frog went a-courting, he did ride, h'm, h'm,
The frog went a-courting, he did [D]ride,
With the [G]sword and pistol [C]by his side, h'm, [D]h'm. [G]

{section: Verse 2}
He [G]rode up to Miss Mouse's door, h'm, h'm,
He rode up to Miss Mouse's [D]door,
Where [G]he had never [C]been before, h'm, [D]h'm. [G]

{section: Verse 3}
He [G]says: Miss Mouse, won't you marry me? h'm, h'm,
Miss Mouse, won't you marry [D]me?
No, [G]not without Uncle [C]Rat will agree, h'm, [D]h'm. [G]

{section: Verse 4}
Uncle [G]Rat went a-running down to town, h'm, h'm,
Uncle Rat went a-running down to [D]town
To [G]get his niece a [C]wedding gown, h'm, [D]h'm. [G]

{section: Verse 5}
The [G]frog would laugh and shake his fat sides, h'm, h'm,
The frog would laugh and shake his fat [D]sides
To [G]think that mouse would [C]be his bride, h'm, [D]h'm. [G]

{section: Verse 6}
O [G]where will the wedding supper be? h'm, h'm,
O where will the wedding supper [D]be?
A[G]way down yonder in the [C]hollow tree, h'm, [D]h'm. [G]

{section: Verse 7}
O [G]what will the wedding supper be? h'm, h'm,
O what will the wedding supper [D]be?
Three [G]green beans and a [C]black-eyed pea, h'm, [D]h'm. [G]

{section: Verse 8}
The [G]first come in was a bumble bee, h'm, h'm,
The first come in was a bumble [D]bee
With his [G]fiddle on [C]his knee, h'm, [D]h'm. [G]

{section: Verse 9}
The [G]next come in was an old fat goose, h'm, h'm,
The next come in was an old fat [D]goose,
He be[G]gan to fiddle and [C]she got loose, h'm, [D]h'm. [G]

{section: Verse 10}
The [G]next come in was the old tom cat, h'm, h'm,
The next come in was the old tom [D]cat,
He says: [G]I'll put a [C]stop to that, h'm, [D]h'm. [G]

{section: Verse 11}
The [G]goose she then flew up on the wall, h'm, h'm,
The goose she then flew up on the [D]wall,
And old [G]tom cat put a [C]stop to it all, h'm, [D]h'm. [G]`,
    "Words: traditional, sung by Mrs. Jane Gentry, Hot Springs, N.C., 1916; printed in Olive Dame Campbell (1882–1954) and Cecil J. Sharp (1859–1924), English Folk Songs from the Southern Appalachians, 1917 (No. 119, version B). Verses 1–10 and 12 of 12 (verse 11 nearly repeats 12); each first line is repeated and the h'm refrain added as in the printed tune for verse 1. Source: https://archive.org/download/englishfolksongs00camp/englishfolksongs00camp_djvu.txt",
  ],
  [
    "pop-goes-weasel",
    "Pop! Goes the Weasel",
    "C",
    120,
    `{section: Verse 1}
[C]Half a pound of tuppenny rice,
Half a pound of [G]treacle,
[C]That's the way the money goes,
[G]Pop! goes the [C]weasel.

{section: Verse 2}
[C]Up and down the City Road,
In and out the [G]Eagle,
[C]That's the way the money goes,
[G]Pop! goes the [C]weasel.`,
    "Traditional English nursery rhyme and dance tune, nineteenth century.",
  ],
  [
    "farmer-in-the-dell",
    "The Farmer in the Dell",
    "G",
    110,
    `{section: Verse 1}
The [G]farmer in the dell,
The [D]farmer in the dell,
Heigh-[G]ho, the derry-o,
The [D]farmer in the [G]dell.

{section: Verse 2}
The [G]farmer takes a wife,
The [D]farmer takes a wife,
Heigh-[G]ho, the derry-o,
The [D]farmer takes a [G]wife.

{section: Verse 3}
The [G]wife takes the child,
The [D]wife takes the child,
Heigh-[G]ho, the derry-o,
The [D]wife takes the [G]child.`,
    "Traditional German children's singing game, brought to America in the nineteenth century. First three verses.",
  ],
  [
    "this-old-man",
    "This Old Man",
    "C",
    120,
    `{section: Verse 1}
This old [C]man, he played one,
He played knick-knack on my [G]thumb;
With a [C]knick-knack paddywhack,
Give a dog a [G]bone,
This old [C]man came rolling [G]home.

{section: Verse 2}
This old [C]man, he played two,
He played knick-knack on my [G]shoe;
With a [C]knick-knack paddywhack,
Give a dog a [G]bone,
This old [C]man came rolling [G]home.

{section: Verse 3}
This old [C]man, he played three,
He played knick-knack on my [G]knee;
With a [C]knick-knack paddywhack,
Give a dog a [G]bone,
This old [C]man came rolling [G]home.`,
    "Traditional English counting song, collected in the early twentieth century. First three verses.",
  ],
  [
    "hush-little-baby",
    "Hush, Little Baby",
    "C",
    80,
    `{section: Verse 1}
Hush, little [C]baby, don't say a word,
Papa's gonna [G]buy you a mockingbird.
And if that [C]mockingbird won't sing,
Papa's gonna [G]buy you a diamond [C]ring.

{section: Verse 2}
And if that [C]diamond ring turns brass,
Papa's gonna [G]buy you a looking glass.
And if that [C]looking glass gets broke,
Papa's gonna [G]buy you a billy [C]goat.`,
    "Traditional American lullaby, collected in the southern United States in the nineteenth century. First two verses.",
  ],
  [
    "bingo",
    "Bingo",
    "G",
    110,
    `{section: Verse}
There was a [G]farmer had a dog,
And [D]Bingo was his name-o.
B-I-[G]N-G-O,
B-I-[D]N-G-O,
B-I-[G]N-G-[D]O,
And [G]Bingo was his [D]name-[G]o.`,
    "Traditional children's song, first printed in English in 1780 (as 'The Farmer's Dog'). Words as commonly sung.",
  ],
  [
    "baa-baa-black-sheep",
    "Baa, Baa, Black Sheep",
    "C",
    100,
    `{section: Verse 1}
Baa, baa, [C]black sheep, have you any [G]wool?
Yes sir, yes sir, three bags [C]full.
One for the [F]master, one for the [C]dame,
And one for the little boy who [G]lives down the [C]lane.`,
    "Traditional English nursery rhyme, first printed about 1744. Melody traditional.",
  ],
  [
    "polly-put-the-kettle-on",
    "Polly Put the Kettle On",
    "C",
    120,
    `{section: Verse}
[C]Polly put the kettle on,
Polly put the [G]kettle on,
Polly put the [C]kettle on,
We'll all have [G]tea. [C]

{section: Verse 2}
[C]Sukey take it off again,
Sukey take it [G]off again,
Sukey take it [C]off again,
They've all gone [G]away. [C]`,
    "Traditional English nursery rhyme, late eighteenth century.",
  ],
  [
    "sing-a-song-of-sixpence",
    "Sing a Song of Sixpence",
    "G",
    110,
    `{section: Verse 1}
Sing a [G]song of sixpence, a [C]pocket full of [G]rye,
Four and twenty [C]blackbirds baked in a [D]pie.
When the [G]pie was opened, the [C]birds began to [G]sing,
Wasn't that a [C]dainty dish to [D]set before the [G]king?

{section: Verse 2}
The [G]king was in his counting-house, [C]counting out his [G]money,
The queen was in the [C]parlour, eating [D]bread and honey.
The [G]maid was in the garden, [C]hanging out the [G]clothes,
When down came a [C]blackbird and [D]pecked off her [G]nose.`,
    "Traditional English nursery rhyme, printed 1744 (Tommy Thumb's Pretty Song Book).",
  ],
  [
    "old-king-cole",
    "Old King Cole",
    "G",
    120,
    `{section: Verse}
Old King [G]Cole was a merry old [D]soul,
And a [G]merry old soul was [D]he;
He called for his [G]pipe and he called for his [C]bowl,
And he called for his [D]fiddlers [G]three.

{section: Chorus}
Every fiddler, he had a fiddle,
And a [C]very fine fiddle had [G]he;
Oh, there's none so rare as can compare
With King [D]Cole and his fiddlers [G]three.`,
    "Traditional English nursery rhyme, eighteenth century.",
  ],
  [
    "hot-cross-buns",
    "Hot Cross Buns",
    "C",
    100,
    `{section: Verse}
Hot cross [C]buns, hot cross [G]buns,
One a penny, two a [C]penny, hot cross [G]buns.
If you have no daughters, give them to your sons,
One a penny, two a penny, hot cross [C]buns.`,
    "Traditional English street cry and nursery rhyme, eighteenth century.",
  ],
  [
    "three-little-kittens",
    "Three Little Kittens",
    "C",
    100,
    `{section: Verse 1}
Three little [C]kittens, they lost their mittens,
And they began to [G]cry,
Oh, mother [C]dear, we sadly fear
Our mittens we have [G]lost.
What! Lost your [C]mittens, you naughty kittens,
Then you shall have no [G]pie.
Mee-ow, mee-ow, mee-ow, mee-ow,
No, you shall have no [C]pie.`,
    "Words: Eliza Lee Follen, 1843 (Little Songs for Little Folks). First verse.",
  ],
  [
    "shell-be-coming-round-the-mountain",
    "She'll Be Coming Round the Mountain",
    "C",
    120,
    `{section: Verse 1}
She'll be [C]coming round the mountain when she comes,
She'll be [G]coming round the mountain when she comes,
She'll be [C]coming round the mountain,
She'll be [F]coming round the mountain,
She'll be [C]coming round the [G]mountain when she [C]comes.

{section: Verse 2}
She'll be [C]driving six white horses when she comes,
She'll be [G]driving six white horses when she comes,
She'll be [C]driving six white horses,
She'll be [F]driving six white horses,
She'll be [C]driving six white [G]horses when she [C]comes.`,
    "Traditional American song adapted from the spiritual 'When the Chariot Comes', about 1890s. First two verses.",
  ],
  [
    "turkey-in-the-straw",
    "Turkey in the Straw",
    "G",
    130,
    `{section: Verse}
As I was [G]going down the road,
With a [C]tired team and a [G]heavy load,
I [G]cracked my whip and the [C]leader sprung,
I [G]says day-day to the [D]wagon tongue.

{section: Chorus}
Turkey in the [G]straw, haw haw haw,
Turkey in the [D]hay, hey hey hey,
Roll 'em up and twist 'em up a [G]high tuck-a-haw,
And hit 'em up a tune called [D]Turkey in the [G]Straw.`,
    "Traditional American folk song and fiddle tune, early nineteenth century (descended from 'Old Zip Coon', 1830s).",
  ],
  [
    "yellow-rose-of-texas",
    "The Yellow Rose of Texas",
    "C",
    100,
    `{section: Verse 1}
There's a [C]yellow rose of Texas that I'm [G]going to see,
No other [C]fellow knows her, nobody only [G]me.
She [C]cried so when I left her, it like to broke my [F]heart,
And if I [C]ever find her, we never more will [G]part.

{section: Chorus}
She's the [C]sweetest little rosebud that Texas ever [G]knew,
Her eyes are bright as diamonds, they sparkle like the [C]dew.
You may [F]talk about your dearest May, and sing of Rosa [C]Lee,
But the [F]yellow rose of [C]Texas is the [G]only girl for [C]me.`,
    "Traditional American song, published 1858 (by 'J.K.'); the 1836 origin is legendary. Words adapted from the commonly sung version.",
  ],
  [
    "my-old-kentucky-home",
    "My Old Kentucky Home",
    "G",
    80,
    `{section: Verse 1}
The sun shines [G]bright in the old Kentucky [D]home,
'Tis summer, the people are [G]gay;
The corn-top's ripe and the meadow's in the [C]bloom,
While the birds make music [G]all the [D]day.
The young folks [G]roll on the little cabin [D]floor,
All merry, all happy and [G]bright;
By'n by hard [C]times comes a-knocking at the [G]door,
Then my old Kentucky [D]home, good [G]night!

{section: Chorus}
Weep no more, my [C]lady, oh weep no more to[G]day;
We will sing one song for my old Kentucky [D]home,
For my old Kentucky [G]home, far a[D]way.`,
    "Words and music: Stephen C. Foster, 1853. Public domain. Kentucky state song (revised words in modern use).",
  ],
  [
    "working-on-the-railroad",
    "I've Been Working on the Railroad",
    "C",
    120,
    `{section: Verse 1}
I've been [C]working on the railroad,
All the live-long [F]day.
I've been [C]working on the railroad,
Just to pass the [G]time away.
Can't you [C]hear the whistle blowing?
Rise up so early in the [F]morn;
Can't you [C]hear the captain shouting,
"[G]Dinah, blow your [C]horn!"

{section: Chorus}
Dinah, won't you [F]blow, Dinah, won't you [C]blow,
Dinah, won't you blow your [G]horn?
Dinah, won't you [F]blow, Dinah, won't you [C]blow,
Dinah, won't you blow your [G]horn?`,
    "American traditional song, published 1894 (Lawrence Gellert / Princeton Songs). Public domain.",
  ],
  [
    "in-the-garden",
    "In the Garden",
    "G",
    70,
    `{section: Verse 1}
I [G]come to the garden alone,
While the [C]dew is still on the [G]roses;
And the [G]voice I hear, falling on my [C]ear,
The [G]Son of God [D]discloses.

{section: Chorus}
And He [G]walks with me, and He [C]talks with me,
And He [G]tells me I am His [D]own;
And the [G]joy we share as we [C]tarry there,
None [G]other has ever [D]known. [G]`,
    "Words and music: C. Austin Miles, 1912. Public domain in the United States.",
  ],
  [
    "just-as-i-am",
    "Just As I Am",
    "G",
    70,
    `{section: Verse 1}
Just as I [G]am, without one [C]plea,
But that Thy [G]blood was shed for [D]me,
And that Thou [G]bidd'st me [C]come to [G]Thee,
O Lamb of [D]God, I [G]come, I come.

{section: Verse 2}
Just as I [G]am, and waiting [C]not
To rid my [G]soul of one dark [D]blot,
To Thee whose [G]blood can [C]cleanse each [G]spot,
O Lamb of [D]God, I [G]come, I come.`,
    "Words: Charlotte Elliott, 1835. Tune 'Woodworth' by William B. Bradbury, 1849. First two verses.",
  ],
  [
    "bringing-in-the-sheaves",
    "Bringing in the Sheaves",
    "G",
    90,
    `{section: Verse 1}
Sowing in the [G]morning, sowing seeds of kindness,
Sowing in the [D]noontide and the dewy eve;
Waiting for the [G]harvest, and the time of reaping,
We shall come re[D]joicing, bringing in the [G]sheaves.

{section: Chorus}
Bringing in the [G]sheaves, bringing in the sheaves,
We shall come re[D]joicing, bringing in the [G]sheaves;
Bringing in the [G]sheaves, bringing in the sheaves,
We shall come re[D]joicing, bringing in the [G]sheaves.`,
    "Words: Knowles Shaw, 1874. Music: George A. Minor, 1880. Public domain.",
  ],
  [
    "standing-on-the-promises",
    "Standing on the Promises",
    "G",
    90,
    `{section: Verse 1}
Standing on the [G]promises of Christ my King,
Through eternal [D]ages let His praises ring;
Glory in the [G]highest, I will shout and sing,
Standing on the [D]promises of [G]God.

{section: Chorus}
Standing, standing, standing on the [G]promises of Christ my Savior;
Standing, standing, I'm standing on the [D]promises of [G]God.`,
    "Words and music: R. Kelso Carter, 1886. Public domain. First verse and chorus.",
  ],
  [
    "softly-and-tenderly",
    "Softly and Tenderly",
    "G",
    70,
    `{section: Verse 1}
Softly and [G]tenderly Jesus is [D]calling,
Calling for [G]you and for [C]me;
See, on the [G]portals He's waiting and [D]watching,
Watching for [G]you and for [D]me. [G]

{section: Chorus}
Come home, come [G]home, ye who are [D]weary, come [G]home;
Earnestly, [C]tenderly, Jesus is [G]calling,
Calling, O [D]sinner, come [G]home!`,
    "Words and music: Will L. Thompson, 1880. Public domain. First verse and chorus.",
  ],
  [
    "fairest-lord-jesus",
    "Fairest Lord Jesus",
    "F",
    70,
    `{section: Verse 1}
[F]Fairest Lord Jesus, [Bb]Ruler of all [F]nature,
O Thou of [C]God and man the [F]Son,
Thee will I [Bb]cherish, [F]Thee will I [C]honor,
Thou, my soul's [F]glory, [Bb]joy and [F]crown.

{section: Verse 2}
[F]Fair are the meadows, [Bb]fairer still the [F]woodlands,
Robed in the [C]blooming garb of [F]spring;
Jesus is [Bb]fairer, [F]Jesus is [C]purer,
Who makes the [F]woeful [Bb]heart to [F]sing.`,
    "German hymn 'Schönster Herr Jesu', 1677; English translation 1850s. Traditional melody (Crusader's Hymn). First two verses.",
  ],
  [
    "joshua-fit-the-battle",
    "Joshua Fit the Battle of Jericho",
    "Am",
    120,
    `{section: Chorus}
Joshua [Am]fit the battle of Jericho, Jericho, Jericho,
Joshua fit the battle of Jericho, and the [E]walls came tumbling [Am]down.

{section: Verse 1}
You may [Am]talk about the men of Gideon,
You may talk about the men of Saul,
But [Am]there's none like good old Joshua
At the [E]battle of [Am]Jericho.`,
    "Traditional African-American spiritual, nineteenth century (first published 1865 in Slave Songs of the United States, with later variants). Public domain.",
  ],
  [
    "oh-mary-dont-you-weep",
    "Oh, Mary, Don't You Weep",
    "G",
    90,
    `{section: Verse 1}
If I could, I surely would,
Stand on the rock where [G]Moses stood.
Pharaoh's army got drownded,
Oh, [D]Mary, don't you [G]weep.

{section: Chorus}
Oh, Mary, don't you [G]weep, don't you mourn,
Oh, Mary, don't you [C]weep, don't you mourn,
Pharaoh's army got [G]drownded,
Oh, [D]Mary, don't you [G]weep.`,
    "Traditional African-American spiritual, nineteenth century. Public domain.",
  ],
  [
    "break-bread-together",
    "Let Us Break Bread Together",
    "G",
    70,
    `{section: Verse 1}
Let us [G]break bread together on our [C]knees,
Let us [G]break bread together on our [D]knees;
When I [G]fall on my knees, with my [C]face to the rising sun,
Oh, [G]Lord, have mercy on [D]me. [G]

{section: Verse 2}
Let us [G]drink wine together on our [C]knees,
Let us [G]drink wine together on our [D]knees;
When I [G]fall on my knees, with my [C]face to the rising sun,
Oh, [G]Lord, have mercy on [D]me. [G]`,
    "Traditional African-American spiritual, nineteenth century. Public domain.",
  ],
  [
    "we-wish-you-a-merry-christmas",
    "We Wish You a Merry Christmas",
    "G",
    120,
    `{section: Verse 1}
We [G]wish you a merry [C]Christmas, we [D]wish you a merry [G]Christmas,
We wish you a merry [Em]Christmas and a [D]happy New [G]Year.

{section: Chorus}
Good [G]tidings we [C]bring to [D]you and your [G]kin,
We wish you a merry [Em]Christmas and a [D]happy New [G]Year.`,
    "Traditional English carol from the West Country, sixteenth to nineteenth century arrangements. First verse and chorus.",
  ],
  [
    "boars-head-carol",
    "The Boar's Head Carol",
    "Am",
    90,
    `{section: Verse 1}
The [Am]boar's head in hand bear I,
Be[G]decked with bays and rosemary;
And I [Am]pray you, my masters, be merry,
[G]Quot estis in convivio.

{section: Chorus}
[Am]Caput apri defero,
Red[G]dens laudes Domino.`,
    "Traditional English carol, printed by Wynkyn de Worde, 1521. Public domain.",
  ],
  [
    "see-amid-the-winters-snow",
    "See Amid the Winter's Snow",
    "G",
    80,
    `{section: Verse 1}
See a[G]mid the winter's snow,
Born for [D]us on earth be[G]low,
See the [C]tender Lamb ap[G]pears,
Promised [D]from eternal [G]years.

{section: Chorus}
Hail, thou [G]ever-blessed morn,
Hail, re[D]demption's happy [G]dawn,
Sing through [C]all Jerusa[G]lem,
Christ is [D]born in Beth[G]lehem.`,
    "Words: Edward Caswall, 1858. Music: John Goss, 1871. Public domain. First verse and chorus.",
  ],
  [
    "bring-a-torch-jeanette-isabella",
    "Bring a Torch, Jeanette, Isabella",
    "Am",
    100,
    `{section: Verse 1}
Bring a [Am]torch, Jeanette, Isabella,
Bring a [E]torch, to the cradle run!
It is [Am]Jesus, good folk of the village,
Christ is [E]born and Mary's calling.
[Am]Ah! Ah! beautiful is the Mother,
[E]Ah! Ah! beautiful is her Son!`,
    "Traditional Provençal carol, sixteenth century (published 1553). English words, 1902. Public domain.",
  ],
  [
    "sussex-carol",
    "On Christmas Night All Christians Sing (Sussex Carol)",
    "G",
    110,
    `{section: Verse 1}
On [G]Christmas night all [C]Christians [G]sing,
To [G]hear the news the [D]angels [G]bring,
News of great [C]joy, news of great [G]mirth,
News of our [D]merciful King's [G]birth.`,
    "Traditional English carol, first printed by Luke Wadding, 1684. Sussex tune collected by Ralph Vaughan Williams, 1904. Public domain. First verse.",
  ],
  [
    "santiana",
    "Santiana",
    "Am",
    100,
    `{section: Verse 1}
O [Am]Santiana gained the day,
Away, Santiana!
He [G]gained the day at Monterey,
All [Am]on the plains of Mexico.

{section: Chorus}
Heave [Am]away, Santiana,
Around Cape Horn in a [G]gale,
All [Am]on the plains of Mexico.`,
    "Traditional sea shanty about General Santa Anna and the Mexican War, nineteenth century. Words after versions in Joanna Colcord, Roll and Go (1924). Chorus simplified.",
  ],
  [
    "cape-cod-girls",
    "Cape Cod Girls",
    "G",
    110,
    `{section: Verse 1}
Cape Cod [G]girls ain't got no combs,
Haul away, [D]haul away.
They comb their hair with codfish [G]bones,
We're bound for [D]Australia.

{section: Chorus}
Heave a[G]way, you rolling kings,
Heave away, [D]haul away.
Heave away, [G]you'll hear me sing,
We're bound for [D]Australia.`,
    "Traditional American sea shanty, nineteenth century. First verse and chorus; see Joanna Colcord, Roll and Go (1924).",
  ],
  [
    "lowlands-away",
    "Lowlands Away",
    "Am",
    80,
    `{section: Verse 1}
I [Am]dreamed a dream the other [Dm]night,
Lowlands, [Am]lowlands away, my [E]John;
My [Am]love she came all dressed in [Dm]white,
My [Am]lowlands a[E]way, [Am]

{section: Chorus}
Lowlands, [Am]lowlands away, my [E]John,
My [Am]lowlands a[E]way. [Am]`,
    "Traditional sea shanty, probably from the Scottish lowlands, nineteenth century. First verse and chorus.",
  ],
  [
    "fire-down-below",
    "Fire Down Below",
    "Am",
    100,
    `{section: Verse 1}
There's a [Am]fire in the galley and [E]nothing to [Am]cook it,
Fire, [Am]fire, fire down be[E]low.
Fetch a [Am]bucket of water, [E]fire's in the [Am]cabin,
Fire, [Am]fire, fire down be[E]low.`,
    "Traditional sea shanty, nineteenth century, sung at the pumps. Words adapted from versions in Joanna Colcord, Roll and Go (1924).",
  ],
  [
    "randy-dandy-o",
    "Randy Dandy-O",
    "G",
    110,
    `{section: Verse 1}
Now we are [G]ready to sail for the Horn,
Way [D]hay, and a-away we'll go,
Our [G]boots and our clothes are all in [D]pawn,
[G]Away, [D]you randy dandy-[G]o!

{section: Chorus}
So heave a[G]way, you jolly boys,
Way [D]hay, and a-away we'll go,
So heave a[G]way, you jolly boys,
[G]Away, [D]you randy dandy-[G]o!`,
    "Traditional sea shanty, nineteenth century. First verse and chorus.",
  ],
  [
    "pay-me-my-money-down",
    "Pay Me My Money Down",
    "G",
    110,
    `{section: Verse 1}
I thought I heard the [G]captain say,
Pay me my money [D]down,
Tomorrow is our sailing [G]day,
Pay me my money [D]down.

{section: Chorus}
Pay me, oh, pay me,
Pay me my money [G]down,
Pay me or go to [D]jail,
Pay me my money [G]down.`,
    "Traditional work song and shanty from the Georgia Sea Islands and the Caribbean, nineteenth century. First verse and chorus.",
  ],
  [
    "oh-dear-what-can-the-matter-be",
    "Oh Dear, What Can the Matter Be?",
    "C",
    110,
    `{section: Verse}
Oh dear, what can the [C]matter be?
Oh dear, what can the [G]matter be?
Oh dear, what can the [C]matter be?
Johnny's so long at the [G]fair.
He promised to [C]buy me a bunch of blue ribbons,
He promised to [G]buy me a bunch of blue ribbons,
He promised to [C]buy me a bunch of blue [F]ribbons
To tie up my [G]bonny brown [C]hair.`,
    "Traditional English folk song, published about 1792 (the first version is credited to a broadside of the 1770s).",
  ],
  [
    "widecombe-fair",
    "Widecombe Fair",
    "G",
    110,
    `{section: Verse 1}
Tom Pearce, Tom Pearce, lend me your grey mare,
All along, down along, out along lee,
For I want for to go to Widecombe Fair,
Wi' Bill Brewer, Jan Stewer, Peter Gurney, Peter Davy,
Dan'l Whiddon, Harry Hawke,
Old Uncle Tom Cobley and all,
Old Uncle Tom [G]Cobley and [D]all.`,
    "Traditional English (Devon) folk song, first published 1889 by Sabine Baring-Gould (English Songs of the West). Public domain. First verse.",
  ],
  [
    "lincolnshire-poacher",
    "The Lincolnshire Poacher",
    "G",
    110,
    `{section: Verse 1}
When I was [G]bound apprentice in famous Lincolnshire,
Full well I [D]served my master for [G]more than seven year,
Till I took up to poaching, as you shall quickly [C]hear:
Oh, 'tis my [G]delight on a [D]shiny [G]night,
In the season of the [D]year.`,
    "Traditional English folk song, published about 1776 (broadside) and collected in the nineteenth century. First verse.",
  ],
  [
    "bobby-shafto",
    "Bobby Shafto",
    "G",
    110,
    `{section: Verse}
Bobby Shafto's [G]gone to sea,
Silver [D]buckles on his [G]knee;
He'll come [C]back and marry [G]me,
Bonny Bobby [D]Shafto[G]!`,
    "Traditional English folk song and nursery rhyme from Northumberland, eighteenth century.",
  ],
  [
    "the-keel-row",
    "The Keel Row",
    "G",
    110,
    `{section: Verse 1}
As I came [G]thro' Sandgate,
Thro' Sandgate, thro' [D]Sandgate,
As I came thro' [G]Sandgate,
I heard a [D]lassie [G]sing.

{section: Chorus}
[G]Weel may the [C]keel row,
The keel row, the [D]keel row,
[G]Weel may the [C]keel row
That my [D]laddie's [G]in.`,
    "Traditional Northumbrian folk song, Newcastle upon Tyne, eighteenth century (published 1770). Public domain.",
  ],
  [
    "blow-the-wind-southerly",
    "Blow the Wind Southerly",
    "Am",
    80,
    `{section: Verse 1}
They told me last night there were ships in the offing,
And I [Am]hurried down to the deep rolling sea;
But my eye could not find it, though ever so [Dm]searching,
[Am]Nor [E]ship [Am]was there for me.

{section: Chorus}
Blow the wind [Am]southerly, southerly, southerly,
Blow the wind [Dm]south o'er the bonnie blue [Am]sea;
Blow the wind southerly, southerly, southerly,
Blow bonnie [E]breeze, [Am]my lover to me.`,
    "Words: Caroline Maria Gray, c. 1870s (Northumbrian tradition; traditional air, nineteenth century). Public domain.",
  ],
  [
    "green-grow-the-rushes-o",
    "Green Grow the Rushes, O",
    "G",
    100,
    `{section: Verse 1}
I'll sing you [G]one, O,
Green grow the [D]rushes, O.
What is your [G]one, O?
One is one and all alone and ever more shall be [D]so.
 
{section: Verse 2}
I'll sing you [G]two, O,
Green grow the [D]rushes, O.
What is your [G]two, O?
Two, two, the lily-white boys, clothed all in green, O,
One is one and all alone and ever more shall be [D]so.`,
    "Traditional English counting song, collected nineteenth century. First two verses.",
  ],
  [
    "little-brown-jug",
    "Little Brown Jug",
    "G",
    120,
    `{section: Verse 1}
My wife and I live all alone,
In a little log hut we call our own;
She loves gin and I love rum,
And don't we have a lot of fun!

{section: Chorus}
Ha, ha, ha, you and [G]me,
Little brown [C]jug, don't I love [G]thee!
Ha, ha, ha, you and [G]me,
Little brown [D]jug, don't I [G]love thee!`,
    "Words and music: Joseph Winner (as 'Eddy Wilder'), 1869. Public domain. First verse and chorus.",
  ],
  [
    "boll-weevil",
    "The Boll Weevil",
    "G",
    100,
    `{section: Verse 1}
Oh, the boll weevil is a little black bug,
Come from Mexico, they say,
Came all the way to Texas, just a-lookin' for a place to stay,
Just a-lookin' for a [G]home, just a-lookin' for a [D]home.`,
    "Traditional American folk and blues ballad, collected about 1908-1910 in Texas and Mississippi. First verse.",
  ],
  [
    "sourwood-mountain",
    "Sourwood Mountain",
    "G",
    130,
    `{section: Verse 1}
[G]Chickens a-crowin' on Sourwood [D]Mountain,
Hey-ho-[G]diddle-um-day,
So many pretty girls I [D]can't count 'em,
Hey-ho-[G]diddle-um-day.`,
    "Traditional Appalachian fiddle tune and song, nineteenth century; collected by Cecil Sharp, 1917. Public domain. First verse.",
  ],
  [
    "colorado-trail",
    "The Colorado Trail",
    "Am",
    80,
    `{section: Verse 1}
Eyes like the morning star, cheek like a rose,
Laura was a pretty girl, God almighty knows,
Weep, all ye little rains, wail, winds, wail,
All along, along, along the Colorado [Am]Trail.`,
    "Traditional American cowboy song, c. 1900, published in John Lomax, Cowboy Songs, 1910. Public domain. First verse.",
  ],
  [
    "the-band-played-on",
    "The Band Played On",
    "C",
    120,
    `{section: Chorus}
Casey would [C]waltz with the strawberry blonde,
And the [G]band played on.
He'd glide 'cross the floor with the girl he adored,
And the [C]band played on.
But his [F]brain was so loaded it nearly ex[C]ploded,
The [G]poor girl would shake with alarm;
He'd [C]ne'er leave the girl with the strawberry [F]curls,
And the [C]band played [G]on, [C]on.`,
    "Words: John F. Palmer. Music: Charles B. Ward. 1895. Public domain. Chorus only.",
  ],
  [
    "little-annie-rooney",
    "Little Annie Rooney",
    "G",
    100,
    `{section: Chorus}
She's my [G]sweetheart, I'm her beau,
She's my [D]Annie, I'm her Joe,
Soon we'll [G]marry, never to part,
Little [D]Annie Rooney is my sweetheart.`,
    "Words and music: Michael Nolan, 1889. Public domain. Chorus only.",
  ],
  [
    "silver-threads-among-the-gold",
    "Silver Threads Among the Gold",
    "G",
    70,
    `{section: Chorus}
Darling, I am [G]growing old,
Silver threads among the [D]gold
Shine upon my [G]brow today;
Life is [D]fading fast a[G]way.
But, my darling, [G]you will be,
Always young and fair to [D]me,
Yes, my darling, [G]you will be,
Always [D]young and fair to [G]me.`,
    "Words: Eben E. Rexford. Music: H. P. Danks. 1873. Public domain. Chorus only.",
  ],
  [
    "bird-in-a-gilded-cage",
    "A Bird in a Gilded Cage",
    "C",
    80,
    `{section: Chorus}
She's only a [C]bird in a gilded [G]cage,
A beautiful sight to [C]see;
You may think she's happy and [F]free from care,
She's not, though she seems to [G]be.
'Tis sad when you [C]think of her wasted [G]life,
For youth cannot mate with [C]age,
And her beauty was sold for an [F]old man's gold,
She's a [G]bird in a gilded [C]cage.`,
    "Words: Arthur J. Lamb. Music: Harry von Tilzer. 1900. Public domain. Chorus only.",
  ],
  [
    "hello-ma-baby",
    "Hello! Ma Baby",
    "C",
    130,
    `{section: Chorus}
Hello! ma baby, hello! ma honey, hello! ma [C]ragtime gal,
Send me a kiss by wire, baby, my heart's on [G]fire!
If you refuse me, honey, you'll lose me, then you'll be [C]left alone;
Oh baby, telephone and tell me I'm your [G]own.`,
    "Words: Ida Emerson and Joseph E. Howard. 1899. Public domain. Chorus only.",
  ],
  [
    "ta-ra-ra-boom-de-ay",
    "Ta-ra-ra Boom-de-ay",
    "G",
    130,
    `{section: Chorus}
Ta-ra-ra [G]Boom-de-ay! Ta-ra-ra [D]Boom-de-ay!
Ta-ra-ra [G]Boom-de-ay! Ta-ra-ra [D]Boom-de-[G]ay!`,
    "Popular song, published 1891 (Henry J. Sayers, from earlier American sources). Public domain. Refrain only.",
  ],
  [
    "sweet-genevieve",
    "Sweet Genevieve",
    "G",
    80,
    `{section: Chorus}
Sweet Gene[G]vieve, the days may come, the days may [D]go,
But still the hands of mem'ry [G]weave
The blissful dreams of long [C]ago;
And my [G]hear[D]t [G]is [D]sighing [G]for thee,
Sweet Genevieve.`,
    "Words: George Cooper. Music: Henry Tucker. 1869. Public domain. Chorus only.",
  ],
  [
    "oh-you-beautiful-doll",
    "Oh! You Beautiful Doll",
    "C",
    120,
    `{section: Chorus}
Oh! you beautiful [C]doll, you great big beautiful doll!
Let me put my [G]arms about you,
I could never [C]live without you;
Oh! you beautiful [C]doll, you great big beautiful doll!
If you ever [G]leave me, how my heart will [C]ache,
I want to [F]hug you, but I fear you'd [C]break,
Oh, oh, oh, [G]oh, oh, you beautiful [C]doll.`,
    "Words: Seymour Brown. Music: Nat D. Ayer. 1911. Public domain. Chorus only (adapted).",
  ],
  [
    "smiles",
    "Smiles",
    "C",
    90,
    `{section: Chorus}
There are [C]smiles that make us happy,
There are [G]smiles that make us blue,
There are [C]smiles that steal away the teardrops
As the sunbeams steal away the [G]dew.
There are [C]smiles that have a tender meaning
That the [G]eyes of love alone may see,
And the [C]smiles that fill my life with sunshine
Are the [G]smiles that you [C]give to me.`,
    "Words: J. Will Callahan. Music: Lee S. Roberts. 1917. Public domain. Chorus only.",
  ],
  [
    "take-you-home-again-kathleen",
    "I'll Take You Home Again, Kathleen",
    "G",
    70,
    `{section: Verse 1}
I'll [G]take you home again, Kathleen,
Across the ocean wild and [D]wide,
To where your [G]heart has ever [C]been,
Since first you were [G]my bonny [D]bride. [G]

{section: Verse 2}
The [G]roses all have left your cheek,
I've watched them fade away and [D]die;
Your voice is [G]sad whene'er you [C]speak,
And tears bedim your [G]loving [D]eyes. [G]`,
    "Words and music: Thomas Westendorf, 1875. Public domain. First two verses.",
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
