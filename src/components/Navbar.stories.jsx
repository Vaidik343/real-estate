import Navbar from './Navbar';

export default {
  title: 'Layout/Navbar',
  component: Navbar, 
  parameters: {
    layout: 'fullscreen',
  },
};

export const Default = {
  decorators: [
    (Story) => (
      <div className="relative min-h-screen bg-black">
        <Story />
      </div>
    ),
  ],
};
