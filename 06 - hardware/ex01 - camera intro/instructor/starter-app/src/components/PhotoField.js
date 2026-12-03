export default function PhotoField({ label, uri, onChange }) {

  async function takePhoto() {
    onChange('https://picsum.photos/seed/notes/800/600')
  }

}
