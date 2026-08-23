<?php

use OCP\Defaults;

$defaults = \OCP\Server::get(Defaults::class);

print_unescaped($l->t('Signing request on %1$s', [$defaults->getName()]));
