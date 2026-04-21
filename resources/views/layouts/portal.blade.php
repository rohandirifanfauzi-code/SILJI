<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'SILJI MyRingNet')</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        ink: '#081122',
                        panel: '#0f172a',
                        accent: '#2563eb',
                        mist: '#e2e8f0',
                    },
                    boxShadow: {
                        panel: '0 24px 60px rgba(15, 23, 42, 0.14)',
                    },
                },
            },
        };
    </script>
    @stack('head')
</head>
<body class="@yield('body_class', 'min-h-screen bg-slate-100 text-slate-900')">
    @yield('content')
    @stack('scripts')
</body>
</html>
