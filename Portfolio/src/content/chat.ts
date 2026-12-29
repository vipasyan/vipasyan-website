/**
 * Add approved chatbot replies here. Each question appears as a quick option;
 * triggers also match free-text messages. Keep specific topics before broad ones.
 * This file is sent to visitors' browsers, so use public information only.
 */
type ChatReply = {
  question: string;
  triggers: string[];
  reply: string;
};

export const chatContent: {
  welcome: string;
  fallback: string;
  replies: ChatReply[];
} = {
  welcome: 'Hi! Ask a question and I’ll check the prepared replies.',
  fallback: 'Please contact the AI Engineer at vipasyan26@gmail.com or use the contact form.',
  replies: [],
};
