import { Link } from '@tanstack/react-router';
import { Camera, Sparkles, Utensils, Award, Target, UserCheck, ChevronRight, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  } as const;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
        {/* Ambient top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[300px] bg-gradient-to-b from-emerald-50/50 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 rounded-full bg-[#2ECC71]/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Beginner-Friendly AI Fitness Platform</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="mt-6 font-sans text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl"
            >
              Your fitness journey <br />
              starts with <span className="text-[#2ECC71]">one photo.</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p 
              variants={itemVariants}
              className="mx-auto mt-6 max-w-2xl text-lg text-gray-500 sm:text-xl leading-relaxed"
            >
              FitLens combines advanced body analysis indicators with clinical-grade calculation formulas. Get a completely customized, beginner-friendly workout and nutrition roadmap designed for your unique physical structure.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/create-plan"
                className="inline-flex h-13 w-full sm:w-auto items-center justify-center rounded-2xl bg-[#2ECC71] px-8 text-base font-semibold text-white shadow-xl shadow-emerald-500/20 transition-all hover:bg-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/30 active:scale-[0.98]"
              >
                Get Started
                <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-13 w-full sm:w-auto items-center justify-center rounded-2xl border border-gray-200 bg-white px-8 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:border-gray-300"
              >
                See How It Works
              </a>
            </motion.div>

            {/* Micro proof badges */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-400 font-medium"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#2ECC71]" /> 100% Secure & Private
              </span>
              <span className="h-3.5 w-px bg-gray-200" />
              <span>Firebase Cloud Saving Included</span>
            </motion.div>

            {/* Visual interactive mockup display */}
            <motion.div 
              variants={itemVariants}
              className="relative mt-16 sm:mt-20 mx-auto max-w-5xl rounded-3xl border border-gray-150 bg-[#F8F9FA] p-4 sm:p-6 shadow-2xl shadow-gray-200"
            >
              <div className="absolute -top-3 left-6 rounded-full bg-gray-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Live Preview
              </div>
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm p-4 sm:p-8 text-left grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Visual side - preview mockup */}
                <div className="lg:col-span-5 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0 lg:pr-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-[#2ECC71]">
                      <Camera className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-gray-900">Optional Visual Analysis</h4>
                      <p className="text-xs text-gray-400">Analysis metrics from 3 simple photo views</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {['Front', 'Side', 'Back'].map((view) => (
                      <div key={view} className="relative aspect-square rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center p-2 text-center group">
                        <Camera className="h-5 w-5 text-gray-400 group-hover:text-[#2ECC71] transition-colors" />
                        <span className="text-[10px] font-semibold text-gray-500 mt-1.5">{view} View</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-5 rounded-xl bg-gray-50 p-3 text-xs text-gray-500 border border-gray-100">
                    🔒 <strong className="text-gray-700">Privacy First:</strong> Photos are securely saved in your private Firebase Firestore profile and are never shared.
                  </div>
                </div>

                {/* Right side - plan outcome mockup */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#2ECC71] uppercase tracking-wider">Example Output Plan</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Beginner Mode</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Your Personalized Fitness Blueprint</h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-3.5">
                      <div className="text-xs font-medium text-gray-400">Target Daily Calories</div>
                      <div className="text-xl font-extrabold text-gray-900 mt-0.5">1,850 kcal</div>
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-3.5">
                      <div className="text-xs font-medium text-gray-400">Hydration Goal</div>
                      <div className="text-xl font-extrabold text-gray-900 mt-0.5">2.5 Liters</div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-100 p-3.5">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Weekly Workout Roadmap</div>
                    <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                        <div key={day} className={`rounded-lg px-2.5 py-2 text-center flex-1 min-w-[65px] border ${
                          i % 2 === 0 ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-gray-50 border-gray-150 text-gray-600'
                        }`}>
                          <div className="font-semibold">{day}</div>
                          <div className="text-[10px] opacity-80 mt-0.5">{i % 2 === 0 ? 'Workout' : 'Rest'}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to launch your fitness path.
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              No complex terminology. Just simple, scientific metrics, straightforward meals, and easy, actionable movements.
            </p>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="flex flex-col rounded-3xl bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#2ECC71] mb-6">
                <Camera className="h-6 w-6 stroke-[2]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">AI Body Analysis</h3>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                Upload optional front, side, or back photos. Our visual analysis indicator framework helps structure body metrics with privacy strictly maintained in-browser.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col rounded-3xl bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#2ECC71] mb-6">
                <Target className="h-6 w-6 stroke-[2]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Personalized Fitness Plan</h3>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                Receive a beginner-friendly workout routine customized with safe, progressive exercises that avoid burnout and fit perfectly around any existing knee or joints constraints.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col rounded-3xl bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#2ECC71] mb-6">
                <Utensils className="h-6 w-6 stroke-[2]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Smart Nutrition Guide</h3>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                Take the guesswork out of eating. Discover your target daily calories, basic protein macro parameters, and easy diet changes based explicitly on your high-level targets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold text-[#2ECC71] uppercase tracking-widest">Simplifying Fitness</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                How FitLens Works
              </h2>
              <p className="mt-4 text-base text-gray-500 leading-relaxed">
                Getting started with fitness should not feel like studying rocket science. We broke the planning phase down to three incredibly straightforward actions.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  {
                    step: '1',
                    title: 'Enter Basic Stats & Goals',
                    desc: 'Share your age, height, weight, activity levels, and any knee or health restrictions so we can calibrate safety bounds.',
                  },
                  {
                    step: '2',
                    title: 'Optional Body Alignment Photos',
                    desc: 'Upload front, side, and back views for high-level shape markers. All processing stays local to your browser.',
                  },
                  {
                    step: '3',
                    title: 'Get Your Custom Plan',
                    desc: 'Instantly download your beginner schedule, personalized calorie/water calculations, and practical grocery tips.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2ECC71] text-white font-sans font-bold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 lg:mt-0 lg:col-span-7">
              <div className="rounded-3xl bg-gray-50 border border-gray-100 p-8 flex flex-col items-center justify-center text-center">
                <Award className="h-16 w-16 text-[#2ECC71] animate-bounce" />
                <h3 className="mt-6 text-xl font-bold text-gray-900">Designed for Starters</h3>
                <p className="mt-2 text-sm text-gray-500 max-w-md">
                  We don't expect you to lift heavy barbells or follow complex keto diets. We believe in building a solid foundation first through enjoyable movements and smart lifestyle modifications.
                </p>
                <div className="mt-8 flex gap-3 text-xs font-semibold text-gray-600 bg-white rounded-2xl px-5 py-3 border border-gray-150 shadow-sm">
                  <span className="flex items-center gap-1"><UserCheck className="h-4 w-4 text-[#2ECC71]" /> Apple Health Inspired</span>
                  <span className="text-gray-200">|</span>
                  <span className="flex items-center gap-1"><Zap className="h-4 w-4 text-amber-500" /> Actionable Daily Steps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="bg-[#2ECC71]/10 py-16 sm:py-20 border-t border-[#2ECC71]/15">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Ready to build your roadmap?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base text-gray-600">
            Take 2 minutes to calculate your base metrics and let our smart AI formulas formulate the rest.
          </p>
          <div className="mt-8">
            <Link
              to="/create-plan"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[#2ECC71] px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10 transition-all hover:bg-emerald-500 hover:shadow-xl hover:shadow-emerald-500/20 active:scale-[0.98]"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8 text-center text-xs text-gray-400">
        <div className="mx-auto max-w-7xl px-4">
          <p>© 2026 FitLens. All rights reserved. Your local privacy is fully guaranteed.</p>
          <p className="mt-1 text-[10px]">FitLens calculations do not replace professional medical or clinical advice.</p>
        </div>
      </footer>
    </div>
  );
}
