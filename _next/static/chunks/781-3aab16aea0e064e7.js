(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[781], {
    1162: (e, t, s) => {
        Promise.resolve().then(s.bind(s, 1568)),
        Promise.resolve().then(s.bind(s, 3888)),
        Promise.resolve().then(s.t.bind(s, 7280, 23))
    }
    ,
    1568: (e, t, s) => {
        "use strict";
        s.d(t, {
            Navigation: () => y
        });
        var a = s(9171)
          , r = s(5843)
          , n = s(9204)
          , o = s(8440)
          , i = s(4107);
        let l = (0,
        o.F)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
            variants: {
                variant: {
                    default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
                    destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                    outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                    secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
                    ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                    link: "text-primary underline-offset-4 hover:underline"
                },
                size: {
                    default: "h-9 px-4 py-2 has-[>svg]:px-3",
                    sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
                    lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
                    icon: "size-9"
                }
            },
            defaultVariants: {
                variant: "default",
                size: "default"
            }
        });
        function d(e) {
            let {className: t, variant: s, size: r, asChild: o=!1, ...d} = e
              , c = o ? n.DX : "button";
            return (0,
            a.jsx)(c, {
                "data-slot": "button",
                className: (0,
                i.cn)(l({
                    variant: s,
                    size: r,
                    className: t
                })),
                ...d
            })
        }
        var c = s(7323)
          , u = s(5730);
        function m(e) {
            let {...t} = e;
            return (0,
            a.jsx)(c.bL, {
                "data-slot": "sheet",
                ...t
            })
        }
        function x(e) {
            let {...t} = e;
            return (0,
            a.jsx)(c.l9, {
                "data-slot": "sheet-trigger",
                ...t
            })
        }
        function h(e) {
            let {...t} = e;
            return (0,
            a.jsx)(c.ZL, {
                "data-slot": "sheet-portal",
                ...t
            })
        }
        function f(e) {
            let {className: t, ...s} = e;
            return (0,
            a.jsx)(c.hJ, {
                "data-slot": "sheet-overlay",
                className: (0,
                i.cn)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50", t),
                ...s
            })
        }
        function b(e) {
            let {className: t, children: s, side: r="right", ...n} = e;
            return (0,
            a.jsxs)(h, {
                children: [(0,
                a.jsx)(f, {}), (0,
                a.jsxs)(c.UC, {
                    "data-slot": "sheet-content",
                    className: (0,
                    i.cn)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500", "right" === r && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm", "left" === r && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm", "top" === r && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b", "bottom" === r && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t", t),
                    ...n,
                    children: [s, (0,
                    a.jsxs)(c.bm, {
                        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
                        children: [(0,
                        a.jsx)(u.A, {
                            className: "size-4"
                        }), (0,
                        a.jsx)("span", {
                            className: "sr-only",
                            children: "Close"
                        })]
                    })]
                })]
            })
        }
        var g = s(6857)
          , p = s(7280)
          , v = s.n(p)
          , j = s(9973);
        function y(e) {
            let {className: t} = e
              , [s,n] = (0,
            r.useState)(!1)
              , o = (0,
            j.usePathname)()
              , i = [{
                href: "/",
                label: "Home"
            }, {
                href: "/about",
                label: "About Us"
            }, {
                href: "/team",
                label: "Team"
            }, {
                href: "/events",
                label: "Events"
            }, {
                href: "/gallery",
                label: "Gallery"
            }, {
                href: "/hall-of-fame",
                label: "Hall of Fame"
            }, {
                href: "/alumni",
                label: "Alumni"
            }, {
                href: "/codelab",
                label: "CodeLab"
            }, {
                href: "/contact",
                label: "Contact"
            }]
              , l = e => "/" === e ? "/" === o : o.startsWith(e);
            return (0,
            a.jsx)("nav", {
                className: "fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-50 ".concat(t),
                children: (0,
                a.jsx)("div", {
                    className: "container mx-auto px-4 sm:px-6 lg:px-8",
                    children: (0,
                    a.jsxs)("div", {
                        className: "flex items-center justify-between h-16 md:h-20",
                        children: [(0,
                        a.jsx)(v(), {
                            href: "https://ltce.in/",
                            className: "flex items-center space-x-2 md:space-x-3",
                            children: (0,
                            a.jsx)("img", {
                                src: "https://res.cloudinary.com/dut5mb3ot/image/upload/v1756188750/1_jozdrp.png",
                                alt: "LTCE Logo",
                                className: "w-20 h-20 object-contain"
                            })
                        }), (0,
                        a.jsx)("span", {
                            className: "font-serif font-bold text-xl text-foreground",
                            children: "CSESA"
                        }), (0,
                        a.jsx)(v(), {
                            href: "/",
                            className: "flex items-center space-x-2 md:space-x-3",
                            children: (0,
                            a.jsx)("img", {
                                src: "https://res.cloudinary.com/dut5mb3ot/image/upload/v1756238601/Untitled_design_1_ptzqbu.png",
                                alt: "CSESA Logo",
                                className: "w-10 h-10 md:w-12 md:h-12 object-contain"
                            })
                        }), (0,
                        a.jsx)("div", {
                            className: "hidden lg:flex items-center space-x-6 xl:space-x-8",
                            children: i.map(e => (0,
                            a.jsx)(v(), {
                                href: e.href,
                                className: "transition-colors text-sm xl:text-base ".concat(l(e.href) ? "text-primary font-medium" : "text-foreground hover:text-primary"),
                                children: e.label
                            }, e.href))
                        }), (0,
                        a.jsxs)(m, {
                            open: s,
                            onOpenChange: n,
                            children: [(0,
                            a.jsx)(x, {
                                asChild: !0,
                                children: (0,
                                a.jsxs)(d, {
                                    variant: "outline",
                                    size: "sm",
                                    className: "lg:hidden bg-transparent",
                                    children: [(0,
                                    a.jsx)(g.A, {
                                        className: "w-4 h-4"
                                    }), (0,
                                    a.jsx)("span", {
                                        className: "sr-only",
                                        children: "Toggle navigation menu"
                                    })]
                                })
                            }), (0,
                            a.jsx)(b, {
                                side: "right",
                                className: "w-[280px] sm:w-[350px]",
                                children: (0,
                                a.jsxs)("div", {
                                    className: "flex flex-col h-full px-4 py-6",
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: "flex items-center justify-between pb-6 border-b border-border",
                                        children: (0,
                                        a.jsxs)(v(), {
                                            href: "/",
                                            className: "flex items-center space-x-2",
                                            onClick: () => n(!1),
                                            children: [(0,
                                            a.jsx)("img", {
                                                src: "https://res.cloudinary.com/dut5mb3ot/image/upload/v1756238601/Untitled_design_1_ptzqbu.png",
                                                alt: "CSESA Logo",
                                                className: "w-10 h-10 object-contain"
                                            }), (0,
                                            a.jsx)("span", {
                                                className: "font-serif font-bold text-xl text-foreground",
                                                children: "CSESA"
                                            }), (0,
                                            a.jsx)("img", {
                                                src: "https://res.cloudinary.com/dut5mb3ot/image/upload/v1756188750/1_jozdrp.png",
                                                alt: "LTCE Logo",
                                                className: "w-20 h-20 object-contain"
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("div", {
                                        className: "flex-1 overflow-y-auto py-6 space-y-6",
                                        children: i.map(e => (0,
                                        a.jsx)(v(), {
                                            href: e.href,
                                            onClick: () => n(!1),
                                            className: "block text-lg px-2 transition-colors ".concat(l(e.href) ? "text-primary font-semibold" : "text-foreground hover:text-primary"),
                                            children: e.label
                                        }, e.href))
                                    }), (0,
                                    a.jsx)("div", {
                                        className: "border-t border-border pt-6",
                                        children: (0,
                                        a.jsxs)("div", {
                                            className: "space-y-4",
                                            children: [(0,
                                            a.jsx)("p", {
                                                className: "text-sm text-muted-foreground",
                                                children: "Computer Science Engineering Students Association"
                                            }), (0,
                                            a.jsxs)("div", {
                                                className: "flex space-x-4",
                                                children: [(0,
                                                a.jsx)("a", {
                                                    href: "#",
                                                    className: "text-muted-foreground hover:text-primary transition-colors text-sm",
                                                    children: "LinkedIn"
                                                }), (0,
                                                a.jsx)("a", {
                                                    href: "#",
                                                    className: "text-muted-foreground hover:text-primary transition-colors text-sm",
                                                    children: "Instagram"
                                                }), (0,
                                                a.jsx)("a", {
                                                    href: "#",
                                                    className: "text-muted-foreground hover:text-primary transition-colors text-sm",
                                                    children: "Email"
                                                })]
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })]
                    })
                })
            })
        }
    }
    ,
    3888: (e, t, s) => {
        "use strict";
        s.d(t, {
            Tabs: () => o,
            TabsContent: () => d,
            TabsList: () => i,
            TabsTrigger: () => l
        });
        var a = s(9171);
        s(5843);
        var r = s(6543)
          , n = s(4107);
        function o(e) {
            let {className: t, ...s} = e;
            return (0,
            a.jsx)(r.bL, {
                "data-slot": "tabs",
                className: (0,
                n.cn)("flex flex-col gap-2", t),
                ...s
            })
        }
        function i(e) {
            let {className: t, ...s} = e;
            return (0,
            a.jsx)(r.B8, {
                "data-slot": "tabs-list",
                className: (0,
                n.cn)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", t),
                ...s
            })
        }
        function l(e) {
            let {className: t, ...s} = e;
            return (0,
            a.jsx)(r.l9, {
                "data-slot": "tabs-trigger",
                className: (0,
                n.cn)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t),
                ...s
            })
        }
        function d(e) {
            let {className: t, ...s} = e;
            return (0,
            a.jsx)(r.UC, {
                "data-slot": "tabs-content",
                className: (0,
                n.cn)("flex-1 outline-none", t),
                ...s
            })
        }
    }
    ,
    4107: (e, t, s) => {
        "use strict";
        s.d(t, {
            cn: () => n
        });
        var a = s(8054)
          , r = s(4055);
        function n() {
            for (var e = arguments.length, t = Array(e), s = 0; s < e; s++)
                t[s] = arguments[s];
            return (0,
            r.QP)((0,
            a.$)(t))
        }
    }
}]);
