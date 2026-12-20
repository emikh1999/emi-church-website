import type { PageContent } from './content-page';

export const faithPages: Record<string, PageContent> = {
  faith: {
    title: '信仰告白', category: 'EMI 的信仰',
    intro: '以下是 EMI 對聖經、上帝、耶穌基督、聖靈、人、救恩與教會的信仰簡介。',
    links: [{ label: 'English Statement of Faith', path: '/faith/en' }],
    sections: [
      { title: '聖經', paragraphs: ['我們相信聖經出於上帝的啟示，在信仰與行事上具有最高權威。（提摩太後書 3:16–17）'] },
      { title: '上帝', paragraphs: ['我們相信獨一的上帝，永恆地以聖父、聖子、聖靈三個位格存在。三個位格都完全是上帝。（申命記 6:4；約翰福音 1）'] },
      { title: '耶穌基督', paragraphs: ['聖子成為人，向世人顯明上帝。祂為全人類的罪獻上自己的生命，受死、埋葬並復活，把永生賜給相信祂的人。（約翰福音 1:1、14；3:16）'] },
      { title: '聖靈', paragraphs: ['聖靈使人知罪，幫助信徒結出屬靈的果子，並賜下各樣的恩賜。（約翰福音 16:8；加拉太書 5:22–23；哥林多前書 12）'] },
      { title: '人', paragraphs: ['上帝按自己的形象創造人，使人能與祂建立關係。（創世記 1:26；哥林多後書 5:17–18）'] },
      { title: '救恩', paragraphs: ['罪得赦免與得救的根基在於耶穌基督在十字架上的犧牲。救恩是上帝出於恩典賜下的禮物。（以弗所書 2:8–9；羅馬書 3:23）'] },
      { title: '教會', paragraphs: ['教會是由信徒組成的基督身體。上帝透過這個群體讓人能體驗、表達並探索祂的愛。（哥林多前書 12–13；馬太福音 28:18–20）'] },
    ],
  },
  'faith/en': {
    title: 'Statement of Faith', category: 'EMI BELIEFS', lang: 'en',
    intro: 'An overview of what EMI believes about Scripture, God, humanity, salvation and the church.',
    links: [{ label: '繁體中文信仰告白', path: '/faith' }],
    sections: [
      { title: 'Scripture', paragraphs: ['We believe that God inspired the Bible and that Scripture holds final authority for belief and conduct. (2 Timothy 3:16–17)'] },
      { title: 'God', paragraphs: ['We believe in one eternal God in three distinct persons: Father, Son and Holy Spirit. Each is fully and equally God. (Deuteronomy 6:4; John 1)'] },
      { title: 'Jesus Christ', paragraphs: ['The Son became human to reveal God and give his life as an atoning sacrifice for humanity’s sin. He died, was buried and rose again, giving life to those who believe. (John 1:1, 14; 3:16)'] },
      { title: 'The Holy Spirit', paragraphs: ['The Holy Spirit brings conviction of sin, enables believers to bear spiritual fruit and equips them with gifts. (John 16:8; Galatians 5:22–23; 1 Corinthians 12)'] },
      { title: 'Humanity', paragraphs: ['God created human beings in his image to share a relationship with him. (Genesis 1:26; 2 Corinthians 5:17–18)'] },
      { title: 'Salvation', paragraphs: ['Christ’s sacrifice on the cross is the basis of forgiveness and salvation. God gives salvation freely by grace. (Ephesians 2:8–9; Romans 3:23)'] },
      { title: 'The Church', paragraphs: ['Believers form the body of Christ, a community in which people can experience, express and explore God’s love. (1 Corinthians 12–13; Matthew 28:18–20)'] },
    ],
  },
};
