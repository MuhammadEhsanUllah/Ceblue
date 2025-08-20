import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '1rem',
			screens: {
				'sm': '640px',
				'md': '768px',
				'lg': '1024px',
				'xl': '1536px',
				'2xl': '1920px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				cebleu: {
					'gold': '#DFB944',
					'gold-light': '#F3D778',
					'gold-rich': '#DFB944',
					'dark': '#1E1E1E',
					'gray-dark': '#333333',
					'gray-light': '#F7F7F7',
					'purple': {
						DEFAULT: '#7E69AB',
						50: '#F5F3FF',
						100: '#EDE9FE',
						200: '#DDD6FE',
						300: '#C4B5FD',
						400: '#A78BFA',
						500: '#9b87f5',
						600: '#8B5CF6',
						700: '#6E59A5',
						800: '#5B409C',
						900: '#4A3680'
					},
					'purple-light': '#8660D4',
					'purple-dark': '#5A359C',
					'blue-dark': '#2D3748',
					'blue': '#007BFF',
					'blue-light': '#40A9FF',
					'blue-pale': '#87CEFA',
					'blue-extra-pale': '#E6F7FF',
					'purple-iconic': '#6F42C1'
				}
			},
			fontFamily: {
				'sans': ['Poppins', 'Montserrat', 'sans-serif'],
				'poppins': ['Poppins', 'sans-serif'],
				'montserrat': ['Montserrat', 'sans-serif']
			},
			fontSize: {
				'xs': '0.75rem',   // 12px
				'sm': '0.875rem',  // 14px
				'base': '1rem',    // 16px
				'lg': '1.125rem',  // 18px
				'xl': '1.25rem',   // 20px
				'2xl': '1.5rem',   // 24px
				'3xl': '1.75rem',  // 28px
				'4xl': '2rem',     // 32px
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'slide-in-right': {
					'0%': { transform: 'translateX(100%)' },
					'100%': { transform: 'translateX(0)' }
				},
				'shimmer': {
					'100%': {
						transform: 'translateX(100%)',
					},
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.5s ease-out forwards',
				'slide-in-right': 'slide-in-right 0.3s ease-out',
				'shimmer': 'shimmer 1.5s infinite',
			},
			backgroundImage: {
				'gold-gradient': 'linear-gradient(to right, #DFB944 0%, #E8C766 100%)',
				'gold-rich-gradient': 'linear-gradient(to right, #DFB944 0%, #E8C766 100%)',
				'dark-gradient': 'linear-gradient(135deg, #1E1E1E 0%, #333333 100%)',
				'gold-line': 'linear-gradient(90deg, #E3C558, #F3D778, #DAB431)',
				'purple-gradient': 'linear-gradient(135deg, #6F42C1 0%, #5A359C 100%)',
				'purple-blue-gradient': 'linear-gradient(135deg, #8660D4 0%, #5A359C 100%)',
				'blue-gradient': 'linear-gradient(135deg, #007BFF 0%, #40A9FF 100%)',
				'blue-soft-gradient': 'linear-gradient(135deg, #40A9FF 0%, #87CEFA 100%)',
				'dark-footer': 'linear-gradient(to bottom, #2D3748 0%, #1E1E1E 100%)'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
