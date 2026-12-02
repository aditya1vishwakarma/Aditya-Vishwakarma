import React from 'react';
import WritingLayout from '../../components/Writing/WritingLayout';
import PrototypeFrame from '../../components/Writing/PrototypeFrame';
import { Section, Lead, P, H2, H3, List, ListItem, Expandable } from '../../components/Writing/Prose';
import JourneyDiagram from './photosscrapbooks/JourneyDiagram';

const PhotosScrapbooks = () => {
  return (
    <WritingLayout
      title="Shared Album Scrap&shy;book"
      category="Selected Works"
    >
      {/* The working prototype, first: public/prototypes/photo-captions */}
      <PrototypeFrame
        src="/prototypes/photo-captions/index.html"
        title="Shared Album Scrapbook, a working prototype of the feature"
        channel="pc-proto"
        caption=""
      />

      <Section className="mb-4">
        <Lead>
          Evolving Shared Albums into a more personal experience by introducing Scrapbooks in iOS's native Photos app.
        </Lead>
      </Section>

      <Section>
        <H2>How it works</H2>
        <P>
          Scrapbook is a new way to look at Shared Albums. Currently, shared albums are a dump of photos from friends or family and playing a slideshow will swipe through all photos. Instead, Scrapbook intelligently gorups photos and curates highlights from the album. Photos reads where and each photo was taken, across everyone’s photos, and creates a page for each highlight.
        </P>
        <JourneyDiagram />
      </Section>

      <Section>
        <H2>Proposed changes</H2>
        <P>
          In iOS 27, a Shared Album is still 'just' a folder: everyone’s photos are placed on the photo grid in the order they were added, with the ability to comment on each photo, albeit somewhat hidden. The demo above walks through a proposed redesign for the Shared Album experience.
        </P>
        <List>
          <ListItem>Scrapbook, in the view menu, turns the album into a short book of the trip: a few photos from each stop, seven pages at most per 'book'. (New)</ListItem>
          <ListItem>Play plays the Scrapbook: the same photos, a card for each day, and each caption under its photo like a subtitle. (New)</ListItem>
          <ListItem>An album with more than one trip gets a book for each. (New)</ListItem>
          <ListItem>Captions and comments sit on the photo, on a sheet of glass, as one component: the writer’s avatar on the left and their words on the right, as in a group chat in Messages. (Redesign)</ListItem>
          <ListItem>Typing @ only finds people in the album. Anyone else gets a quiet “isn’t in this album” instead of an invite. (New)</ListItem>
        </List>
      </Section>

      <Expandable
        label="Read more about the details"
        summary="Why I made it, the rules behind each page, what I cut, the questions I’d expect in review, how I’d measure it, every state, other Apple devices, and how I’d ship it."
        closeLabel="Close the details"
      >
        <Section>
          <H2>Shared Albums in iOS 27</H2>
          <P>
            iOS 27 rebuilt Shared Albums. Photos now share at full resolution, anyone can react with an emoji, the owner can let others manage the album, people can join from a link, and friends on Android and Windows can add photos. iOS 27.2 made captions and comments editable.
          </P>
          <P>
            An album still works like a folder with a comment thread on each photo, though. Everyone’s photos land in one grid in the order they were added. A road trip shared by four friends runs to hundreds of photos, many of them the same view from four phones, and Play either runs through all of them or picks a selection that doesn’t follow the trip. I wanted Photos to do the editing: turn the album into a short book of the trip, with the words of the people who were there.
          </P>
        </Section>

        <Section>
          <H2>How the Scrapbook is built</H2>
          <P>
            The short version is above. These are the rules behind it.
          </P>
          <List>
            <ListItem>Photos works out the trip’s days from when each photo was taken, across everyone’s phones. A day runs from 4am to 4am, so a photo taken at 1am stays with the night before.</ListItem>
            <ListItem>Each day splits into stops: a new place, or two hours without a photo. A page is one stop, headed with its place and time of day, like “Alta Lake · Day 2 · Saturday afternoon.”</ListItem>
            <ListItem>A page shows up to three photos: any with a caption first, then the ones Photos rates highest, as it already does for Memories, and never two of the same view. Add, on each page, opens every photo in the album, so anyone can put another one on it.</ListItem>
            <ListItem>The photos lie over each other like prints, never cropped, tilted or framed, with each caption and its two newest comments underneath.</ListItem>
            <ListItem>The cover is the first page, and the rest turn sideways like a book.</ListItem>
          </List>
        </Section>

        <Section>
          <H2>What I cut</H2>
          <List>
            <ListItem>A card on the album’s cover on the trip’s anniversary, for whoever opened it that day. Without a notification, almost nobody would open the album on the right day, and Photos already brings old trips back in Memories and the Photos widget. I’d rather have those open the trip’s Scrapbook. A notification was never an option: one sent to a whole group can’t account for a breakup or a death.</ListItem>
            <ListItem>Places to write outside the photo itself, in the player and on Scrapbook pages. Writing starts on the photo, so the book and the slideshow stay for reading.</ListItem>
            <ListItem>A shared soundtrack. Slideshows in iOS 27 already have music, and a friend without Apple Music wouldn’t hear what the others picked.</ListItem>
            <ListItem>Any reactions beyond the emoji iOS 27 already has. More kinds of feedback would push the album toward a social feed.</ListItem>
            <ListItem>Threaded replies. Comments stay in one list under each caption, because threads would push the sheet past a third of the screen.</ListItem>
            <ListItem>Suggested captions, until I know how people write their own. Apple Intelligence could suggest one when someone asks, and it would never post anything on its own.</ListItem>
            <ListItem>New ways to build the group. Making a Shared Album and inviting people is already easy.</ListItem>
          </List>
        </Section>

        <Section>
          <H2>Questions I’d expect in review</H2>
          <P>
            These are the pushbacks I’d expect from the Photos team, and what I’d do about each one.
          </P>
          <List type="numbered">
            <ListItem>A real trip album has hundreds of photos, and a book of every moment would run to dozens of pages. So the book has a fixed budget: never more than seven pages after the cover, however big the album. Every day gets a page, and so do the trip’s first and last stops, so the book runs from where the trip started to where it ended. The biggest stops get the rest. A 300-photo road trip comes to about twenty photos, a couple of minutes when played.</ListItem>
            <ListItem>Pages depend on knowing where each photo was taken. Shared albums made or upgraded in iOS 27 keep location, so the Scrapbook needs iOS 27. Location comes first; when someone has turned location off for Camera, a page falls back to the time of day, like “Saturday morning.” Imported photos and images saved from a chat carry the date they were saved, not taken, so they stay out of the book unless someone puts one on a page by hand. Photos added from Android are out of the first version.</ListItem>
            <ListItem>The book has to be the same on every phone, or “look at page four” stops making sense. The first device to build it saves which photos go on which page, as small records alongside the album: the same kind of data as comments, which iCloud already syncs. Edits are records too. Rebuilding the book on each phone could give different results on different versions of iOS.</ListItem>
            <ListItem>One person’s change reaches everyone. Edits follow the album’s permissions in iOS 27. When someone takes a photo off a page, Photos fills the space with another from that stop, never a near-identical shot of the one removed, so taking out a photo of yourself doesn’t bring back a friend’s version of it. A photo someone adds stays.</ListItem>
            <ListItem>Not every shared album is one trip. Photos groups an album into trips by place and time, as it already finds trips in a library. An album with one trip gets the book in the demo. One with several, like a road trip in July and Japan in November, opens on a list with a book for each, and a few photos from an ordinary weekend stay in the grid. People can rename, merge, split or hide a trip without touching the photos. The grid always stays the raw album, which is why the Scrapbook is a view you switch to.</ListItem>
            <ListItem>Most people won’t write. The book holds up without captions, because Photos picks the photos, and a caption makes it better by putting its photo on the page, first. I’d watch how many albums get a caption in their first week, and work on how people find the caption field before adding anything else.</ListItem>
            <ListItem>Memories already makes films from your library, and Journal holds private writing. The Scrapbook is everyone’s photos, the same book for the whole group, edited together, and it’s a view of an album they already share, so nobody has to choose where the trip goes.</ListItem>
          </List>
        </Section>

        <Section>
          <H2>How I’d measure it</H2>
          <P>
            For a feature inside the OS, I’d learn more from internal use and the developer and public betas than from A/B tests. Analytics are opt-in and shouldn’t touch what anyone wrote, so I’d measure counts: how many albums get opened as a Scrapbook, how often Play runs to the end, how many albums get a caption in their first week, and how often people swap a photo off a page. A high swap rate would mean Photos is picking the wrong photos. If people start leaving albums or hiding them from Memories, I’d treat that as a warning.
          </P>
        </Section>

        <Section>
          <H2>Designing the details</H2>

          <H3>Every state</H3>
          <List>
            <ListItem>With nothing written, a photo shows a single “Add a caption” pill. Writing always starts on the photo, never on a Scrapbook page or in the player.</ListItem>
            <ListItem>With a caption, the photo shows the caption, the newest comments that fit, and an “Add a comment” field that says who can read it: “Shared with Mina, Priya and Ralph.”</ListItem>
            <ListItem>With a long thread, older comments fold into a line like “4 earlier comments,” on the photo and on its page.</ListItem>
            <ListItem>While someone types, the sheet moves above the keyboard and can grow taller there.</ListItem>
            <ListItem>While the album plays, only captions show. With Captions turned off in the player’s More menu, the photos play bare.</ListItem>
            <ListItem>When two people caption a photo at once, the second caption becomes a comment, with a line telling its writer why, so nothing they wrote goes missing.</ListItem>
            <ListItem>When someone leaves the album, their tags turn into plain text, and anyone can remove a tag of themselves.</ListItem>
          </List>

          <H3>Type and hierarchy</H3>
          <P>
            What people write is set in New York, Apple’s serif, and the interface stays in San Francisco, so you can tell at a glance what a person said. Captions are about 22 points and comments about 16, stepping down to 19 and 15 on a Scrapbook page with more than one caption. The avatars share one column, so every line starts at the same edge whether it’s a caption or a reply. A tag is the same serif in italic with a thin underline, which marks it without turning the sentence into a row of blue links.
          </P>

          <H3>Accessibility and other languages</H3>
          <List>
            <ListItem>VoiceOver reads the writer’s name before each caption or comment, and who took each photo on a page.</ListItem>
            <ListItem>At accessibility text sizes the words keep their size and the sheet scrolls. On a Scrapbook page, the photos get smaller to make room.</ListItem>
            <ListItem>Reduce Transparency makes the sheet solid, and Increase Contrast strengthens its edge.</ListItem>
            <ListItem>Reduce Motion stops the slow pan and zoom while the album plays, and turns the Scrapbook’s pages without the depth.</ListItem>
            <ListItem>In Arabic and Hebrew the component mirrors, with the avatar on the right, and the Scrapbook turns from right to left.</ListItem>
            <ListItem>New York doesn’t cover every script, so the fallback serif for those languages needs to be chosen on purpose.</ListItem>
          </List>

          <H3>Finding it</H3>
          <P>
            A small text.bubble symbol marks captioned photos in the grid, so people can see which photos have something written on them without the grid getting busy. Scrapbook sits in the view menu beside Grid, where people already change how an album looks. The Captions switch lives in the player’s More menu, next to the other playback options, instead of in Settings.
          </P>
        </Section>

        <Section>
          <H2>Designing the system</H2>

          <H3>Other Apple devices</H3>
          <List>
            <ListItem>On iPad and Mac, the Scrapbook opens as two-page spreads.</ListItem>
            <ListItem>On Mac, the comment sheet appears on hover and Return posts a comment.</ListItem>
            <ListItem>On Apple TV, the album plays with captions as large subtitles, and there’s no typing.</ListItem>
            <ListItem>In Vision Pro, a caption sits along the photo’s lower edge, at the photo’s depth, so it reads as part of the print.</ListItem>
            <ListItem>On Apple Watch, you can reply to a notification by dictation or a quick reply, and nothing more.</ListItem>
          </List>

          <H3>Notifications</H3>
          <P>
            Photos would keep notifying people about album activity the way Shared Albums do today, and a tag notifies the person tagged. Nothing in this design sends a notification on its own: not the Scrapbook, and not a new trip.
          </P>

          <H3>Where the conversation lives</H3>
          <P>
            There will be a group chat about the trip anyway. Sharing the album into Messages would link back to it instead of copying the comments, so there’s one place to reply. Comments stay attached to their photo, where they’ll still make sense a year later. Captions would also be searchable in Photos on the device, and Siri could find them.
          </P>

          <H3>The hard moments</H3>
          <List>
            <ListItem>Anyone can leave the album, and hiding it from Memories and the widget would sit alongside the option Photos already has to feature a person less.</ListItem>
            <ListItem>The person who took a photo, and anyone who manages the album, can remove a caption on it without anyone being notified.</ListItem>
            <ListItem>Tags are never suggested from your People album, because those face names live on your device and nobody else should see them.</ListItem>
            <ListItem>Communication Limits, which today cover calls, FaceTime, Messages and iCloud contacts, would extend to comment threads.</ListItem>
          </List>

          <H3>Who has to agree</H3>
          <P>
            Human Interface Design, Accessibility, Localization and Privacy would review the design. The iCloud, Messages and Notifications teams own the services it runs on, and Legal and Trust &amp; Safety would weigh in on anything people post.
          </P>

          <H3>Phasing</H3>
          <List>
            <ListItem>The first version ships on iPhone, iPad and Mac, for albums made or upgraded in iOS 27: captions on the photo, tags, and the Scrapbook with a book for each trip. Photos added from Android stay out of the book, and imported photos only go in by hand.</ListItem>
            <ListItem>The next brings captions to Apple TV and Vision Pro, lets people export a trip as a movie with captions burned in (comments never are), and has Memories and the Photos widget open a trip’s Scrapbook when its anniversary comes up.</ListItem>
            <ListItem>After that come thread summaries and suggested captions, only when someone asks for them.</ListItem>
          </List>
        </Section>
      </Expandable>
    </WritingLayout>
  );
};

export default PhotosScrapbooks;
