// Story data structure for the Transition Simulator
// Structure: Start → Path A/B/C → Impact → Choice 1/2 → Conclusion

const storyData = {
    // Start: Initial Context
    start: {
        id: 'start',
        vignette: `<p>It is 2040, and you are living in a mid-sized, coastal city. Due to extensive exacerbation of climate change, your city is now subject to everyday slow-burn climate consequences, such as elevated heat, but also climate change catastrophes, like intense sea-level rise, heatwaves, and resource shortages. In order to combat this climate crisis, a coalition government has been elected by the city. You are the community planner, appointed to shape the city's long-term transition. As the city begins the long process of planning the transition, it is your goal to choose the central framework to guide the transition and articulate why you think this is the right choice.</p>`,
        choices: [
            {
                label: 'Choice A: Degrowth Communism',
                description: 'A framework grounded in reducing material throughput and energy use, prioritizing well-being over growth, and challenging the growth paradigm.',
                detailedDescription: `<p>As a city planner, you recently encountered Kohei Saito's 2020 book <em>Slow Down: The Degrowth Manifesto.</em> You read his capitalist takedown, where he said, "It is capitalism, with its demands for unlimited maximalization of profits and economic growth, that is fundamentally unable to protect the Earth's environment" (203). Reading Saito made you take a look around your own city, and you are shocked by what you find:</p>

<p>Individuals are flocking to high-paying jobs that produce no use-value. Just yesterday, a fresh-out-of-ivy-league-21-year-old got paid $400k a year for marketing! Marketing! Meanwhile, jobs that actually make peoples' lives better – like Sarah, the caretaker for your old-aged parents – get worked to the bone with hardly any pay. And recently Sarah told you that her boss at the hospital is forcing her to use new technology that makes her just a monitor for a machine. All her work now, Sarah says, is completely tedious and uniform. And your brother, as a public school teacher, struggles to make ends meet on rent, despite thousands of empty apartments in your city. But the Wall Street Journal says GDP growth has been at an all time high! How could this be?</p>

<p>Your head starts spinning when you start looking around the world in this light. It had never occurred to you that things could be different! You had never wondered, <em>Would my life really be that different if consulting jobs didn't exist??</em> In near disbelief, you realize that Saito was right: it must be impossible to make production compatible with nature under the current system, one which demands unlimited profit at all costs. You realize you need to use Saito's vision of Degrowth Communism to save your city. Here's what this entails:</p>

<p>
1. All unoccupied housing units will become collectively owned. While this will inevitably face backlash, you understand that housing should be treated as an inherent use-value rather than a commodity.<br><br>
2. All work weeks will be reduced to 25-hours a week. This will be accompanied with high-income salaries being capped. This will include a reevaluation of jobs. Wages for work that produces use-value, like careworkers, will increase. In doing so, productivity will fall, and <em>this will be allowed and encouraged.</em><br><br>
3. Finally, you take your most radical step: you ban all industries that do not produce use-value. This includes marketing, consulting, and finance. These industries will be phased out over 5 years, despite imminent backlash.
</p>`,
                nextNode: 'pathA'
            },
            {
                label: 'Choice B: Eco-modernism / Decoupling',
                description: 'A framework focused on technological innovation and decoupling economic growth from environmental impact.',
                detailedDescription: `<p>As a city planner, you decide that before committing to something as disruptive as degrowth, you owe it to your city to do an honest comparison to other options, like eco-modernism. That's when you discover Hickel and Hallegatte's back-and-forth debate surrounding Degrowth and Eco-modernism called, "Can we live within environmental limits and still reduce poverty? Degrowth or decoupling?" You blink – did you read that right? <em>Did you just hit the jack pot??</em></p>

<p>You read their arguments carefully, and you <em>do</em> recognize the legitimacy of the Degrowth movement. In many ways, you think that Hickel is right: decoupling GDP growth from emissions is essential, and it has never been done before. But then again, neither has a coordinated, technology-driven transition backed by capital, policy, and political will. <em>I didn't get a Harvard degree in urban planning to reside over your cities' managed decline,</em> you think to yourself! You feel that you are going to be able to figure out decoupling, and then other cities will be able to follow suit.</p>

<p>Upon reading Hallegate's arguments, you are increasingly convinced that GDP does not need to decline for your city to reduce its impact on the environment. When you read that, historically, a decline in GDP has led to a recession with unemployment, lower quality of life, and social instability, your body literally shudders. You think about your city's current climate crisis and realize that's exactly what your city cannot afford. Your mind flashes to your sister, Lauren, who has been struggling to find a job despite her college education. You think about how Lauren is just one of the many unemployed citizens of your city – totalling a record high. <em>What a PR blemish.</em> You also realize that the climate crises around you only compounds and exacerbates these economic vulnerabilities. <em>Isn't protecting citizens' livelihoods part of environmental justice?</em></p>

<p>The more you think about it, the more you recognize that growth itself isn't the problem: it's <em>unsustainable</em> growth that is. Indeed, there would be many benefits, both tangible and intangible, from introducing new policies that still promote sustainable economic growth. Afterall, you live in one of the <em>sunniest,</em> <em>coastal</em> cities. If solar irradiance is abundant and offshore windpower is tangible, you would be a fool not to harness their powers to achieve net zero emissions! And, by focusing your efforts on grid modernization, battery storage, green construction, and climate-resilient infrastructure, you realize that growth will rise in the process. This growth would increase tax revenue that would allow for even more sustainable infrastructure. <em>Yes, it must be technology that will help path the way to decoupling,</em> you think to yourself.</p>

<p>That's when you stumble upon Alexander Ornella's chapter on carbon capture technologies, and now you're feeling more certain than ever. Ornella says that we've already engineered the solution for decoupling in the form of clean technologies, we're just waiting to implement it. It makes you wonder, <em>What if the future has already been engineered - it's just waiting for scale?</em> Eco-moderinism starts to feel less like a policy choice or framework, and now more like something already underway.</p>

<p>Instead of shrinking the economy, you decide you're going to rewire it. Here's what you propose:</p>

<p>
1. You're going to redirect all public and private investment into renewable energy, grid updates, and climate-resilient infrastructure suited to your coastal shoreline.<br><br>
2. You create incentives for clean tech firms, green manufacturing, and energy-efficient development.<br><br>
3. Aggressive emissions standards required by law with steep fines for ANY violations. You increase government spending to be able to support the restructuring of all current energy sources.<br><br>
4. A commitment to "green jobs" as the backbone of social stability.
</p>`,
                nextNode: 'pathB'
            },
            {
                label: 'Choice C: Ecosocialism',
                description: 'A framework combining socialist principles with ecological sustainability, focusing on democratic planning and addressing both social inequality and environmental crisis.',
                detailedDescription: `<p>You've now read Hallegate, Heckel, Saito, and some Marx. The truth is, you just don't know who is right. Everyone makes convincing arguments, and yet both feel like uncompromising extremes. You think that both frameworks have merits, and you don't want to forgo key features of either of them. Looking around, you definitely agree that marketing and consulting can go (at this point, that's a no brainer), but you feel that other parts of the economy, like construction sectors, must grow in order to facilitate this transition. Your stomach convulses when you think about all the young talent flocking to high-paying jobs that produce no use-value, and you feel like it is your moral duty to do something to help people whose jobs actually make peoples' lives better. Again, you're reminded of Sarah, the caretaker for your old-aged parents, and your brother, the public school teacher, who are both struggling to make ends meet every single month. Surely shrinking the economy isn't the answer, and yet, the Wall Street Journal says GDP growth has been at an all time high and things still feel <em>so</em> bad. How could this be? How can it say everything is so good, when everything is so, well, bad?</p>

<p>That is when you encounter Stale Holgerson's "Neither Productivism on Degrowth: Thoughts on Ecosocialism." It's as if he's read your mind: <em>your eyes widen at the thought of a compromise.</em> From Holgerson, you learn GDP growth or degrowth is the wrong question: you need qualitative, not quantitative goals.</p>

<p>This moment comes as a breakthrough. Suddenly, you realize that there must be ways to limit economic activity and biophysical throughput without having degrowth as the predominant message – one that would prompt absolute outrage from the already struggling population – especially those suffering from unemployment. From this, you realize that there is a way to reorganize society to value jobs and labor that produce social goods. <em>To hell with marketing and consulting</em>, you think to yourself, and you realize you already feel a little bit better. To embrace Holgerson's Eco-socialist framework, you decide to stop asking whether the economy should grow or shrink, and decide to start asking <em>which parts</em> of the economy should grow or shrink. You carefully curate the message of this effort: it's reorganization, <em>not</em> Degrowth. Here's what this entails:</p>

<p>
1. You ban sectors that produce no social value - marketing, finance, consulting, etc. meanwhile, you protect these works through retraining programs with guaranteed employment.<br><br>
2. Meanwhile, you expand climate-critical and community-critical sectors that address collective needs. This means building out care work, education, housing, transit, energy infrastructure, and climate care/adaptation. These areas of the economy will attract construction, but only for specific sectors that have social use-value.<br><br>
3. Importantly, you establish democratic planning councils to help you enact this transition. These planning councils are organized labor in collaboration with environmental organizations and community groups. The coalition will be responsible for democratically deciding what to get built, expanded, or dismantled. While this is an out-there idea, you've been reading up on the success of ecosocialism and want to make sure you do this right. You encountered Derek Wall's book chapter, "Why Ecosocialism," where he argues that ecosocialism will either live or die by the commons. You realize that shared control over necessities is critical.<br><br>
4. Most of all, you decide that GDP cannot be your transition's headline metric. Instead, you establish an evaluation framework predicated on employment stability, access to basic human needs like housing and care, reductions of emissions, coalition building, and democratic participation.
</p>`,
                nextNode: 'pathC'
            }
        ]
    },

    // Path A: Degrowth Communism - Impact Only
    pathA: {
        id: 'pathA',
        vignette: `<p><strong>Impact:</strong></p>

<p>With these changes, outrage spreads quickly. You look around, and yet again, you are shocked to see a world you do not recognize. While you succeeded in turning empty apartment units into commons, new tensions have emerged over who deserves housing first. Long-time city residents demand priority. Migrant families organize nightly assemblies to garner support for their interests. Houses that are further from the coastline are in even higher demand.</p>

<p>Meanwhile, you are seeing capital flight and legal challenges, <em>in bulk,</em> funded by former elites – especially those whose wealth once flowed from the now-banned industries. They too have taken to nightly assemblies. In fact, they are threatening to leave. When you turn on the news, you see leading-democratic-donor Paul Smith calling you an "authoritarian planner" and "climate-communist." This segment is part of Smith's 24-hour-long broadcast segment to "boycott and defund" your city planning department. Smith spent $3 million on this segment. Online, the backlash takes a different tone: children on Tiktok are calling this an "elite-life crisis" – elites have such a profound identity crisis they are binge-spending on luxury purses and quietly lose their interest in playing golf. You're amazed to find yourself wondering: <em>Maybe elite flight wouldn't…be so bad?</em></p>

<p>Still, you cannot deny that some of your goals are taking shape. There is declining tax revenue from the condensed wages and diminished work week. Imports to your city have slowed by 47 percent. Teachers and care workers are reporting real relief for the first time in years. Nurses are spending more time with patients, and your brother has finally signed a lease he can afford. You are even seeing that bureaucratic decision-making is moving slowly – oh, <em>so slowly,</em> that city planning meetings have record attendance, as residents argue, reconsider, vote, reconsider again, and argue some more.</p>

<p>Other consequences are harder to decipher. Tax revenues continue to plummet as wages condense even more. This threatens to challenge an emerging planning crisis. Meanwhile, you see the unexpected solidarity among workers – a fragile solidarity that has not yet articulated itself as a resentment or endorsement of your work.</p>

<p>You see a rise of an alternative status system: suddenly, individuals whose work contributes to social good seem to gain more social recognition. <em>Did a former consultant just devote their life to community organizing??</em> You recall the chapter called "The utopia of degrowth" in the book you read by Giorgos Kallis, who imagined a world of alternative valuation systems – you just didn't expect it to come true!!</p>

<p>And most of all, you see a restless public: people suddenly have so much time but do not know how to use it. The afternoons stretch on — individuals flood libraries and parks, and the bike lane was just discovered by half of the city's residents. Some citizens feel liberated, but others feel lost.</p>

<p>Clearly, your work is far from done, and this moment is crucial. You must decide what to do next to consolidate your forward progress and capitalize on this momentum:</p>`,
        choices: [
            {
                label: 'A1: Intervene (time restructuring)',
                description: `<p>You decide to make use of individuals' extensive free time and freshly-built coalitions. In other words, you decide that time itself should be used as a shared resource, leveraged to amplify common good. Afterall, you feel that surplus time risks reproducing older, structural hierarchies.</p>

<p>To do so, you launch a city-wide experiment on collective use of individuals' time. To do so, you redirect funding to coastline rebuilding, libraries, care collectives, arts, and skill-sharing centers. While participation is voluntary, it's highly visible and helps individuals gain prestige in the newfound social valuation systems. You have prior marketing workers help you launch a campaign that asks citizens: "What will you do with your free time?"</p>

<p>And most of all, you remember Kallis' warning about democracy: it must go hand and hand with degrowth. Thus, above all, you encourage active participation in the assemblies for future decision making in the city. Together, you will figure out how to manage future common resources and combat climate change.</p>`,
                nextNode: 'conclusionA1'
            },
            {
                label: 'A2: Hands-off (citizens decide)',
                description: `<p>You decide that the best course of action would be for individuals to decide, on their own, how they would like to spend their increased free time. You realize that promoting certain work decisions over others would be the final straw against you, doing more harm than good. You trust that the new system of values will push individuals towards work that has social value. You also recognize that, after all, individuals are self-interested and want to pursue high-prestige conditions.</p>

<p>You also have come to realize that the new coalitions are fragile – which also makes them inclined to seek a common enemy. The accusations of authoritarianism in the media scare you… after all, you <em>are</em> enforcing a lot of change. And, you have already instituted many of the infrastructural/systemic changes that are necessary for degrowth communism. Thus, you decide that it would be best to let citizens acclimate and use their free time in the ways that they feel are best, rather than enforcing even more change.</p>`,
                nextNode: 'conclusionA2'
            }
        ]
    },

    // Conclusion A1
    conclusionA1: {
        id: 'conclusionA1',
        vignette: `<p>It's two years later, and your city has finally learned how to spend its time meaningfully! Looking over your collective time management experiment, you're pleased to see that it has taken root – even if it's been in uneven ways. Just last night, Sarah was telling you about the new care collectives. Now, they rotate responsibility rather than burning out individuals. "I can't believe we used to live any other way!" she says. Meanwhile, the coastal rebuilding projects also double as a socializing space. Now, all the former marketers use their skills to design flyers for community assemblies. You may also be wondering about the consultants, and you would be happy to heart that <em>even they</em> have found a way to contribute: they facilitate the community meetings that they no longer dominate and control.</p>

<p>While not everyone participates, citizens feel that their participation is legible and valued. Time itself has transformed from a private and fragmented good into a public common.</p>

<p>Inevitably, you have critics, you accuse you of coercion and violation of personal rights by laying claim on individuals' time. These critics argue that the prestige you have tried to stamp out has been reassigned, not abolished. They say that now, visibility amidst the community has replaced wages as the new social currency. You pause on this one, and realize that you don't entirely disagree. <em>But is that so bad? At least it has use-value ...</em> In any case, you realize that people have found a way to feel needed and socially important. For many, this is the first time they have ever experienced this. People who have been taught to work compulsively, to produce more, to achieve prestige, have now learned that it's important to know when to stop.</p>

<p>The collective assemblies continue to stall decision making. You're sorry to realize that inefficient decision making is still painful – no, it has not gotten any easier. The assemblies are still brimming with arguments that stall, and then reopen again like picking a wound. And yet, you have found ways to tolerate this because they still manage to produce enduring policies. These policies have proven to endure, because they are collectively-agreed-upon commitments, not top-down decrees.</p>

<p>Importantly, emissions have fallen and consumption and throughput has stalled. To measure success of these metrics, the city considers sufficiency – not speed.</p>

<p>Amidst all of the chaos, you have come to realize that the ideological degrowth movement did not deliver a blueprint to you. Instead, it offers you a practice, or maybe even a ritual. This practice requires constant attention, participation, and restraint. The city is not perfect and the climate crisis is not over. Rather, the city is undergoing a critical process of unlearning old behaviors and replacing them with something new and critical: how to live together, within natural limits.</p>`,
        choices: []
    },

    // Conclusion A2
    conclusionA2: {
        id: 'conclusionA2',
        vignette: `<p>Two years have gone by, and the city is quieter. It's also much harder to read. In the absence of your formal guidance, the surplus time has spread unevenly. You look at some neighborhoods in your city, and are overjoyed by what you see: shared gardens and recreation spaces, informal care networks, weekly discussions that sometimes result in mobilization, but other times wander and dissolve. All this, you are proud to see, has grown organically.</p>

<p>You also look to other neighborhoods, and see something different: individuals have retreated, and some still struggle to find purpose without schedules, incentives, or explicit expectations.</p>

<p>This dichotomy has produced a new hierarchy of confidence: those who feel comfortable navigating this ambiguity have learned to thrive. Others, however, have felt stranded and still struggle to determine how to contribute to a world that no longer dictates what is valuable.</p>

<p>The media, however, has lauded you for turning your back on authoritarianism. As the media backlash subsides, former elites leave quietly. When the dust settles, you see that the city has stabilized, but in social fragments. You do note that these fragments feel superior to the former political fragmentation before you began your planning. <em>At least there are accessible channels for change. And, at least these channels align with producing social value.</em> You feel sure that this fragmentation is superior, which helps you feel proud of your transition.</p>

<p>You are also happy to see that consumption and emissions are at an all time low. For many citizens, the quality of their lives has skyrocketed. They feel less rushed, less exhausted, and are far more healthy. And yet, you wish the city had a social cohesion. You recall that fragile alliance that you had once glimpsed, back at the beginning of the transition. It just never quite solidified without durable institutions or top-down guidance.</p>

<p>With time, you have begun to understand what this path offers, and also what it withholds. Freedom, now unstructured, has protected citizens' autonomy. But, it comes at the expense of a guaranteed sense of belonging. You come to realize that degrowth, as imagined by scholars like Saito and Kallis, looks different without guidance: it resists domination, but also resists coordination at the same time.</p>

<p>You sleep peacefully knowing that the city has escaped a tyrannical and crushing growth. <em>But will it learn how to replace GDP growth with something else?</em></p>`,
        choices: []
    },

    // Path B: Eco-modernism / Decoupling - Impact Only
    pathB: {
        id: 'pathB',
        vignette: `<p><strong>Impact:</strong></p>

<p>Within the first year, you see a transformed city. Suddenly, cranes dominate the skyline, mobilized to produce the renewable energy infrastructure your city needs. Enough offshore wind has been commissioned to supply almost 75% of the city's current energy demand. Solar projects on roof tops and in city-outskirts promise to make up the rest.</p>

<p>Amidst this transformation, employment rates have gone up. Your sister Lauren, all of a sudden, has found valuable work in engineering – making full use of her degree. Construction jobs have surged as well, though they are intermittent and non-permanent in nature. This new activity has led to soaring tax revenues – so big that they almost rebounded entirely. Housing prices rocket as your city's green growth attracts talent like a moth to a flame.</p>

<p>Energy demand has continued to rise, even as efficiency improves – good thing you thought about overbuilding! Supply chains have stretched outwards, exporting the environmental burden of minerals and technology components out of your city. <em>What else was I supposed to do, keep using fossil fuels? At least this is an environmental improvement,</em> you think to yourself. After all, your city alone didn't have all the materials it needed domestically, so there really was no way around it. <em>If anyone tries to say anything, I'll just point to the falling, plummeting emissions,</em> you begin thinking to yourself.</p>

<p>You turn on the TV and you see mixed, but mostly positive reviews. You see multi-billionaire electric-vehicle-company CEO Joe Shmo praising your city as the "climate innovation hub." Such endorsements open the flood gates for venture capital. Your pragmatism is world-wide, and you're basically famous now too. In fact, the Saturday Night Live cast just featured your city, calling you the "practical grown ups" of the climate crisis: "They haven't fallen for that fanatical, job-killing, hippie-dippie, voodoo Degrowth trap!"</p>

<p>But critics have begun asking uncomfortable questions – you realize that falling emissions and GDP growth might not be enough to deflect these ones. <em>Are emissions really falling fast enough? Are they falling here or simply being displaced? And who, exactly, is benefiting most from the green boom? Where are the minerals coming from?</em> You shut your laptop – that's not the point for right now. The city feels busy again! It's purposeful – optimistic. You feel certain that the world will follow our lead.</p>

<p>With this momentum, you realize you must make a choice:</p>`,
        choices: [
            {
                label: 'B1: Double down on green growth',
                description: `<p>You have come so far, you don't want to back down now. Speed is everything and you know that climate timelines are unforgiving. You also feel that there is a momentum right now that you don't want to waste - political will is shortlasting, so you are going to make the most of it and handle the consequences as they come. After all, non-action has consequences too: the climate catastrophe you were trying to avoid in the first place. So, you decide to expand incentives, welcome private capital at scale, and fast-pass permitting. You have come to the conclusion that if green growth is going to work, it has to work fast.</p>`,
                nextNode: 'conclusionB1'
            },
            {
                label: 'B2: Compromise (guard rails)',
                description: `<p>You realize that the consequences of deepening inequalities are too great for your conscience. While growth is still the engine of your operation, you decide that the growth needs explicit guard rails. You are going to gently temper and guide expansion by enacting housing controls, stricter labor standards, and some caps on energy demand. Your ultimate goal of decoupling, you have come to understand, must be achieved by strong governance, or else it will outrun its own benefits.</p>`,
                nextNode: 'conclusionB2'
            }
        ]
    },

    // Conclusion B1
    conclusionB1: {
        id: 'conclusionB1',
        vignette: `<p>It's two years later and your city is totally unrecognizable. And, internationally admired. The energy build out is ongoing and full speed ahead. Emissions are falling faster than you thought was possible - you even began experimenting with carbon drawdown. In the face of unprecedented reduction statistics, most critics have been silent. Other cities have even began copying your model! The city is under constant scrutiny – just this week, delegations arrived to study your permitting processes, your private partnerships, and, of course, you!</p>

<p>But what these delegations fail to recognize are the consequences of this rapid, green energy boom. While the housing prices stabilized, they stabilized at levels that many of the city's longtime residents cannot afford. While green jobs exist in abundance, they are highly stratified. There are engineers, managers, and executives at the top, who enjoy maximal benefits and permanent positions. But at the bottom, temporary construction and maintenance workers cycle in and out. Inequality has not been eradicated in your city: it has been reorganized around the transition itself.</p>

<p>Green infrastructure has sprouted up everywhere, changing the entire city's skyline. Their timelines have been rapid, but sometimes rushed. An increasing number of projects meet deadlines at the expense of durability standards, and retrofitting has become routine. The city tells itself that this is way better than fossil fuel alternatives, and you think they're right – it probably is.</p>

<p>But amidst this change, something subtle has gone on. You realize that the transition has been defined by a new pattern: growth first, distribution later. You realize that speed, which was once your primary tactic against climate change, has also become your governing logic. So, amidst good climate numbers and a buzzing economy, you're left with a question: did you just bring about a true transition? Or, is it a new way of life that is now too big, too quick, too consuming, that it will never slow down.</p>`,
        choices: []
    },

    // Conclusion B2
    conclusionB2: {
        id: 'conclusionB2',
        vignette: `<p>It's two years later, and the results you are seeing are steady, though nothing spectacular. The renewable energy buildout continues chugging along, but is guided and tempered with your constraints. Through your housing controls, the worst price spikes are bunted. Jobs that were once fleeting are stabilized by imposed labor standards. And, energy demand grows more slowly, while emissions continue to fall at a pace that satisfies scientists, and the best of the venture capitalists.</p>

<p>Media attention has subsided, which conveniently helps subdue the sound of growing frictions. Investors have begun complaining about the pace of the energy roll out, and some clean energy firms have even relocated to cities that are able to move faster with fewer questions. The remaining projects, though, are the ones that have adapted to the rules.</p>

<p>The largest change pertains to the political narrative. Headlines have begun appreciating the transition as <em>governed</em>, backed by justified transitions and legitimate tradeoff accountabilities. Tradeoffs are actually debated openly rather than obscured by technical language and justified by a crisis. The urgency of growth no longer gets the final say, though it is still very much relevant.</p>

<p>Emissions have fallen, but not at unprecedented levels. You're proud that you have not sidelined all social justice issues in the face of urgency, but you are left with some concerns that haunt you. <em>Have I gone too slowly when time mattered most?</em></p>

<p>Despite your fear, you're reassured by the cohesion of the city. The environmental and economic benefits of the transition are more difficult to monopolize, and the costs are harder to outsource. You realize that decoupling wasn't an economic or engineering challenge after all. It was a political one. You realize that you haven't yet escaped risk, you've just chosen to distribute it.</p>`,
        choices: []
    },

    // Path C: Ecosocialism - Impact Only
    pathC: {
        id: 'pathC',
        vignette: `<p><strong>Impact:</strong></p>

<p>For the first time ever, your transition framework has rendered labor unions as central to the climate transition, rather than an obstacle. This has led to a tremendous expansion of planning meeting participation: teachers, nurses, transit workers, and construction members, all part of their own respective unions, are attending the planning meetings. These groups work together with the climate scientists and the city's engineers. <em>Is that a former coal-worker-turned-transit-worker collaborating with a PHD-having scientist?</em> You don't believe your eyes. One night at a group assembly, you look around the room and are filled with pride: No one is talking about GDP. They're arguing about care, access, and responsibility. All as a collective obligation and social good. Maybe Walls knew what he was talking about!</p>

<p>So far, the responses from your citizens have been incredibly mixed. Many applaud your work, thanking you for envisioning a transition that does not ask working people to be the first ones to make sacrifices. Your friend Sarah and your brother both reach out to you and laud your decision. You screenshot the texts from them – <em>Saving these for later,</em> you think to yourself. <em>For safekeeping.</em></p>

<p>And yet, others are accusing you online of "class warfare disguised as pragmatism" – they're apparently shocked to discover that changing who benefits from the economy might upset those who used to benefit the most. The phrase continues to circulate, despite no one being able to envision a climate transition that would <em>not</em> count as class conflict…</p>

<p>Investors are a whole different beast – they don't know whether to empty their pockets into your hands or criticize you for stomping on consulting and finance – most of all, they're just grateful they made their money in finance when they did. Meanwhile, newspaper editorials accuse you of "picking winners." You pause for a moment on this phrase —What <em>a curious complaint from institutions that never objected when the same winners kept winning.</em></p>

<p>There's more that feels unclear – something that evaded Saito, Hickel, and Hallegate's visions for the future: the city isn't accelerating towards a greener, modern future, and nor is it deccelerating into an unprecedented degrowth utopia. Instead, it feels like it's arguing –openly and loudly – about what the city owes its people and who it's willing to fight for.</p>

<p>When you listen, you realize that ecosocialism wasn't the neat and shiny compromise you imagined. Instead, you realize, it's a bet that class politics – <em>not</em> growth metrics like GDP – can anchor and propel the transition forward. Overall, you're pleased with your eco-socialist effort and need to figure out how to push it forward.</p>`,
        choices: [
            {
                label: 'C1: Center labor',
                description: `<p>You decide that to take the next step, you need to center organized later even more explicitly than before. To do so, you will strengthen union funding, mandate that workers are represented on every planning council, and link climate investment directly to job guarantees and minimum wages.</p>`,
                nextNode: 'conclusionC1'
            },
            {
                label: 'C2: Center climate targets',
                description: `<p>In the face of the time-sensitive climate catastrophe, you feel that extended negotiation will slow down action too much. You decide that you will keep your eco-socialist framework, but center reaching climate targets as the priority. This will require streamlining decisions when emission targets are at stake, even if it alienates some labor groups, in order to ensure consistent forward momentum and progress.</p>`,
                nextNode: 'conclusionC2'
            }
        ]
    },

    // Conclusion C1
    conclusionC1: {
        id: 'conclusionC1',
        vignette: `<p>Two years later, you are proud of what you see when you look around your city. The transition no longer feels speedy, but it feels anchored. It feels anchored in the dedicated working class, who have used their power to enact climate policy that is materially credible. This feels like the first time, at least in the news you have read, where you see a climate transition that has felt materially real to those who once experienced it as a threat. The jobs that are tied to the transition are all stable, unionized, and empowered. This is largely because the workers are actively shaping the plans they help to implement. For example, each time when new infrastructure is built, the workers enact a plaque that acknowledges each person who contributed to the endeavor. It's as if the workers are able to recognize themselves in it.</p>

<p>This is not to say work has been easy or seamless: each planning meeting is crowded and contentious. Union representatives still have different visions for infrastructure than engineers, and environmental groups clash with transit workers over timelines and materials. This means that decisions take longer than what would be ideal. Outsiders struggle to perceive that true progress is transpiring – the most recent headlines complain about gridlock and warn about investor impatience.</p>

<p>Nonetheless, emissions <em>are</em> falling, employment is rising, and livelihoods of those around you are tangibly improved. Projects continue and policies actually survive multiple election cycles. You feel proud to realize that this is because they are defended by something deeper than slogans: they're defended by true coalitions. Of course, you cannot help but compare your city's progress to cities that have bet everything on speed. But, you rest easy knowing that when opposition arises, it does not come from a forgotten class or coalition, but from the ongoing push and pull that comes with negotiating priorities.</p>

<p>Through this effort, you realize that ecosocialism, at least in its current form, is all about legitimacy, not efficiency. You have not shortcutted any crises, but to do so you had to conduct long, messy, frustrating, and ultimately <em>public</em> arguments to achieve this change. That being said, you know this transition will hold; the people finally believe that it is theirs.</p>`,
        choices: []
    },

    // Conclusion C2
    conclusionC2: {
        id: 'conclusionC2',
        vignette: `<p>It's two years later, and the emission reductions are impressive and have attracted national attention. With all of your hard work, and prioritization of climate targets, you have met your targets within the intended timelines. You have streamlined emission-related decisions, which were all justified by urgency and backed by experts. To outsiders, your city appears to be disciplined. This stands as proof that climate action does not need to be in endless negotiation.</p>

<p>And yet, on the inside, things look far more fractured. Some labor groups have been totally alienated amidst the process due to continual override by experts. Your planning committee insists that these overrides were an unavoidable tradeoff. Though labor groups were ultimately keyed in, it always came too late – oftentimes after the decision making had been done. This repeated occurrence eroded their trust, causing rifts amidst the labor-environmentalist coalition. This rift is deepened as workers are ultimately the ones who implement decisions that they did not fully shape. This has generated resentment – though not loud, it persists.</p>

<p>In the end, you still call your transition framework ecosocialist, and in many ways it is. The production has been completely reorganized, and now social goods and use-value producing jobs are prioritized. Growth trajectory grows in a controlled, directed capacity, rather than being unleashed entirely. And yet, the once-promising coalition now feels far thinner, driven by emission targets rather than community goals and solidarity.</p>

<p>You are proud of what you have delivered to your city, though you do wonder how durable the change will be. Climate policy has been passed and, in many ways, has succeeded. But without a cohesive class politics driving these policies, you fear there may be a moment when the climate urgency no longer justifies their exclusion. <em>Have I solved the conflict? Or just postponed it?</em></p>`,
        choices: []
    }
};

// Sources data
const sourcesData = {
    title: 'Sources',
    content: `<p>Chapter 5 of Giorgos Kallis' Book "Degrowth", called "<a href="https://www.jstor.org/stable/j.ctv5cg82g.8" target="_blank">The utopia of degrowth</a>" (pp. 117-148)</p>

<p><a href="https://www.jstor.org/stable/j.ctv5cg82g" target="_blank">https://www.jstor.org/stable/j.ctv5cg82g</a></p>

<p>Chapter 3 of Hickel's book <em>Exploring Degrowth: A Critical Guide</em>, called "Degrowth in Practice"</p>

<p><a href="https://www.jstor.org/stable/j.ctv15d81qc" target="_blank">https://www.jstor.org/stable/j.ctv15d81qc</a></p>

<p>Ornella, A. D. (2022). "Why nature won't save us from climate change but technology will": creating a new heaven and a new earth through carbon capture technologies. In S. Maasen & D. Atwood (Eds.), <em>Immanente Religion – Transzendente Technologie: Technologiediskurse und gesellschaftliche Grenzüberschreitungen</em> (1st ed., pp. 193–224). Verlag Barbara Budrich. <a href="https://doi.org/10.2307/j.ctv25c4zbv.11" target="_blank">https://doi.org/10.2307/j.ctv25c4zbv.11</a></p>

<p>Wall, D., & Blanco, H. (2010). Why Ecosocialism? In <em>The Rise of the Green Left: Inside the Worldwide Ecosocialist Movement</em> (pp. 1–22). Pluto Press.</p>

<p><a href="https://doi.org/10.2307/j.ctt183p6c3.5" target="_blank">https://doi.org/10.2307/j.ctt183p6c3.5</a></p>`
};
