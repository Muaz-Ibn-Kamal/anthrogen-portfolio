export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ANTHROGEN Lab</h3>
            <p className="text-muted-foreground">
              Innovation, research, and sustainable engineering at the heart of Earth's Ants.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>anthrogenlab@gmail.com</p>
              <p>Dhaka, Bangladesh</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">

              <a href="https://www.instagram.com/anthrogenlab.official" className="text-muted-foreground hover:text-accent transition-colors">
                Instagram
              </a>
              <a href="https://www.youtube.com/@ANTHROGENLab" className="text-muted-foreground hover:text-accent transition-colors">
                YouTube
              </a>
              <a href="https://www.facebook.com/anthrogenlab" className="text-muted-foreground hover:text-accent transition-colors">
                Facebook
              </a>
                            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>© 2025 ANTHROGEN Lab — sister concern of Earth's Ants</p>
        </div>
      </div>
    </footer>
  )
}
