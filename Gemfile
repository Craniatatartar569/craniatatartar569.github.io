# frozen_string_literal: true

source "https://rubygems.org"

ruby "3.4.13"

gem "jekyll", "~> 4.4.1"
gem "minimal-mistakes-jekyll", "~> 4.28.1"
# Ruby 3 no longer ships webrick, which `jekyll serve` needs.
gem "webrick", "~> 1.8"
# Octokit (pulled in by the theme) warns on every build without this.
gem "faraday-retry", "~> 2.2"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.17"
  gem "jekyll-include-cache", "~> 0.2"
  gem "jekyll-paginate", "~> 1.1"
  gem "jekyll-redirect-from", "~> 0.16"
  gem "jekyll-seo-tag", "~> 2.8"
  gem "jekyll-sitemap", "~> 1.4"
end

group :development do
  gem "html-proofer", "~> 5.2"
end
